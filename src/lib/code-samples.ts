export type CodeSample = {
  id: string;
  title: { es: string; en: string };
  subtitle: { es: string; en: string };
  lang: string;
  file: string;
  code: string;
  points: { es: string; en: string }[];
};

export const codeSamples: CodeSample[] = [
  {
    id: "domain",
    title: { es: "Dominio con invariantes", en: "Domain with invariants" },
    subtitle: {
      es: "La regla vive en la entidad, no en el controlador. Si alguien intenta romperla, no compila un pedido inválido.",
      en: "The rule lives in the entity, not the controller. If someone tries to break it, an invalid order simply can't exist.",
    },
    lang: "csharp",
    file: "GiuCrew.Core/Entities/Order.cs",
    code: `public void AddItem(
    Guid productId,
    string productName,
    decimal unitPrice,
    int quantity,
    IEnumerable<string>? removedIngredients = null
)
{
    EnsurePending();
    if (productId == Guid.Empty)
        throw new ArgumentException("Product ID cannot be empty.", nameof(productId));
    if (quantity <= 0)
        throw new ArgumentOutOfRangeException(
            nameof(quantity),
            "Quantity must be greater than zero."
        );

    // Dos combos del mismo producto con distinta personalizacion son lineas
    // distintas: "con bacon" y "sin bacon" no se pueden fusionar en una.
    var existingItem = _items.FirstOrDefault(item =>
        item.ProductId == productId && item.HasSameCustomization(removedIngredients)
    );
    if (existingItem is not null)
    {
        int newQuantity = checked(existingItem.Quantity + quantity);
        existingItem.UpdateQuantity(newQuantity);
        RecalculateTotals();
        return;
    }

    var item = new OrderItem(Id, productId, productName, unitPrice, quantity, removedIngredients);
    _items.Add(item);
    RecalculateTotals();
}`,
    points: [
      {
        es: "La colección de ítems es privada y se expone como solo lectura.",
        en: "The item collection is private and exposed as read-only.",
      },
      {
        es: "Las reglas se validan antes de mutar el estado, así no quedan objetos a medio modificar.",
        en: "Rules are checked before mutating state, so objects are never left half-modified.",
      },
      {
        es: "checked evita un desbordamiento silencioso al sumar cantidades.",
        en: "checked prevents a silent overflow when adding quantities.",
      },
      {
        es: "La personalización forma parte de la identidad de la línea: «con bacon» y «sin bacon» no se fusionan.",
        en: "Customization is part of the line's identity: 'with bacon' and 'without bacon' never merge.",
      },
    ],
  },
  {
    id: "result",
    title: { es: "Patrón Result", en: "Result pattern" },
    subtitle: {
      es: "Los errores esperables se devuelven, no se lanzan. El compilador te obliga a mirar el resultado antes de usarlo.",
      en: "Expected errors are returned, not thrown. The compiler forces you to check the result before using it.",
    },
    lang: "csharp",
    file: "GiuCrew.Core/Common/Result.cs",
    code: `public class Result
{
    protected Result(bool isSuccess, Error? error)
    {
        if (isSuccess && error is not null)
            throw new InvalidOperationException("A successful result cannot carry an error.");

        if (!isSuccess && error is null)
            throw new InvalidOperationException("A failed result must carry an error.");

        IsSuccess = isSuccess;
        _error = error;
    }

    private readonly Error? _error;

    public bool IsSuccess { get; }
    public bool IsFailure => !IsSuccess;

    public Error Error =>
        _error
        ?? throw new InvalidOperationException("A successful result does not have an error.");

    public static Result Success() => new(true, null);
    public static Result Failure(Error error) => new(false, error);
}`,
    points: [
      {
        es: "El constructor impide crear un Result que sea éxito y error a la vez.",
        en: "The constructor prevents a Result from being both success and failure.",
      },
      {
        es: "Acceder a Error en un éxito lanza: el estado inválido es imposible de leer.",
        en: "Reading Error on a success throws: the invalid state can't be read.",
      },
      {
        es: "Cada uno de estos caminos tiene un test en verde.",
        en: "Each of these paths has a passing test.",
      },
    ],
  },
  {
    id: "handler",
    title: { es: "Caso de uso", en: "Use case" },
    subtitle: {
      es: "Un handler por operación: lee, aplica la regla de dominio y traduce la excepción a un error de aplicación.",
      en: "One handler per operation: read, apply the domain rule, translate the exception into an application error.",
    },
    lang: "csharp",
    file: "GiuCrew.Core/Orders/ConfirmOrder/ConfirmOrderHandler.cs",
    code: `public async Task<Result> HandleAsync(
    ConfirmOrderCommand command,
    CurrentUser user,
    CancellationToken cancellationToken = default
)
{
    var order = await _orders.GetByIdAsync(command.OrderId, cancellationToken);
    if (order is null)
        return Error.NotFound("order.not_found", "No encontramos ese pedido.");

    // Un cliente no puede confirmar el pedido de otro.
    var access = user.EnsureCanAccessCustomer(order.CustomerId);
    if (access.IsFailure)
        return access.Error;

    try
    {
        order.Confirm();
    }
    catch (InvalidOperationException exception)
    {
        return Error.Conflict("order.cannot_confirm", exception.Message);
    }

    _orders.Update(order);
    await _unitOfWork.SaveChangesAsync(cancellationToken);

    return Result.Success();
}`,
    points: [
      {
        es: "No hay try/catch genérico: solo se captura la excepción que el dominio lanza a propósito.",
        en: "No catch-all: only the exception the domain intentionally throws is caught.",
      },
      {
        es: "La capa de aplicación decide el tipo de error; la API decide el código HTTP.",
        en: "The application layer picks the error type; the API picks the HTTP status.",
      },
      {
        es: "El handler depende de interfaces, no de EF Core, así se testea con mocks.",
        en: "The handler depends on interfaces, not EF Core, so it's tested with mocks.",
      },
      {
        es: "La autorización se valida en el caso de uso: un cliente no confirma el pedido de otro.",
        en: "Authorization is enforced in the use case: a customer cannot confirm someone else's order.",
      },
    ],
  },
  {
    id: "jwt",
    title: { es: "JWT con rotación de refresh", en: "JWT with refresh rotation" },
    subtitle: {
      es: "El token en claro nunca se guarda: solo su hash SHA-256. Si detecta reutilización, revoca toda la familia.",
      en: "The raw token is never stored — only its SHA-256 hash. On reuse detection, the whole family is revoked.",
    },
    lang: "csharp",
    file: "BlazorJwtDemo.Api/Auth/TokenService.cs",
    code: `private (RefreshToken Entity, string RawToken) CreateRefreshToken(Guid userId)
{
    // 64 bytes de aleatoriedad criptográfica, codificados en Base64Url.
    var raw = Base64UrlEncoder.Encode(RandomNumberGenerator.GetBytes(64));

    var entity = new RefreshToken
    {
        UserId = userId,
        TokenHash = HashRefreshToken(raw),
        ExpiresAt = DateTimeOffset.UtcNow.AddDays(_options.RefreshTokenDays),
    };

    return (entity, raw);
}

public static string HashRefreshToken(string rawToken) =>
    Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(rawToken)));`,
    points: [
      {
        es: "RandomNumberGenerator, no Random: entropía criptográfica real.",
        en: "RandomNumberGenerator, not Random: real cryptographic entropy.",
      },
      {
        es: "Si un token robado se reutiliza, se revocan todos los tokens activos del usuario.",
        en: "If a stolen token is reused, every active token for that user is revoked.",
      },
      {
        es: "Access token de 15 minutos y refresh de 7 días, configurables.",
        en: "15-minute access tokens and 7-day refresh tokens, both configurable.",
      },
    ],
  },
  {
    id: "efcore",
    title: { es: "EF Core con Fluent API", en: "EF Core with Fluent API" },
    subtitle: {
      es: "El mapeo se declara en clases separadas, no con atributos en las entidades: el dominio queda limpio.",
      en: "Mapping lives in separate classes, not attributes on entities: the domain stays clean.",
    },
    lang: "csharp",
    file: "GunterBar.Infrastructure/Data/Configurations/DrinkConfiguration.cs",
    code: `public class DrinkConfiguration : EntityBaseConfiguration<Drink>
{
    public override void Configure(EntityTypeBuilder<Drink> builder)
    {
        builder.HasKey(d => d.Id);

        builder.Property(d => d.Name)
            .IsRequired()
            .HasMaxLength(100);

        builder.Property(d => d.Price)
            .IsRequired()
            .HasColumnType("decimal(18,2)");

        builder.Property(d => d.Type)
            .IsRequired()
            .HasConversion<string>();

        builder.HasMany(d => d.Ingredients)
            .WithOne(di => di.Drink)
            .HasForeignKey(di => di.DrinkId)
            .IsRequired()
            .OnDelete(DeleteBehavior.Cascade);
    }
}`,
    points: [
      {
        es: "decimal(18,2) para dinero: nunca float, que pierde precisión.",
        en: "decimal(18,2) for money: never float, which loses precision.",
      },
      {
        es: "El enum se guarda como texto legible en la base.",
        en: "The enum is stored as readable text in the database.",
      },
      {
        es: "Borrado en cascada declarado explícitamente, sin depender del default.",
        en: "Cascade delete declared explicitly, not left to the default.",
      },
    ],
  },
  {
    id: "minimalapi",
    title: { es: "Minimal APIs con roles", en: "Minimal APIs with roles" },
    subtitle: {
      es: "Endpoints declarativos con documentación y autorización adjuntas, sin controladores inflados.",
      en: "Declarative endpoints with documentation and authorization attached, no bloated controllers.",
    },
    lang: "csharp",
    file: "BlazorJwtDemo.Api/Endpoints/AdminEndpoints.cs",
    code: `public static void MapAdminEndpoints(this RouteGroupBuilder group)
{
    group.MapGet("/stats", GetStatsAsync)
        .WithSummary("Métricas básicas del panel de administración");

    group.MapGet("/users", GetUsersAsync)
        .WithSummary("Lista paginada de usuarios con búsqueda");

    group.MapPost("/users", CreateUserAsync)
        .WithSummary("Crea un usuario con uno o varios roles");

    group.MapPut("/users/{id:guid}", UpdateUserAsync)
        .WithSummary("Actualiza datos, roles y bloqueo de un usuario");

    group.MapDelete("/users/{id:guid}", DeleteUserAsync)
        .WithSummary("Elimina un usuario");

    group.MapGet("/roles", GetRolesAsync)
        .WithSummary("Lista los roles disponibles");
}`,
    points: [
      {
        es: "El grupo entero exige el rol Admin: la autorización se valida en el servidor.",
        en: "The whole group requires the Admin role: authorization is enforced server-side.",
      },
      {
        es: "{id:guid} valida el formato en el ruteo, antes de llegar al handler.",
        en: "{id:guid} validates the format during routing, before the handler runs.",
      },
      {
        es: "Cada endpoint se documenta con OpenAPI sin escribir un controlador.",
        en: "Each endpoint is documented via OpenAPI without writing a controller.",
      },
    ],
  },
];
