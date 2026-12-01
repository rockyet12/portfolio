export type Decision = {
  id: string;
  problem: { es: string; en: string };
  context: { es: string; en: string };
  decision: { es: string; en: string };
  tradeoff: { es: string; en: string };
  evidence: { es: string; en: string };
  project: string;
  tags: string[];
  code?: string;
  codeFile?: string;
};

export const decisions: Decision[] = [
  {
    id: "webhook-order",
    problem: {
      es: "Un webhook duplicado podía aprobar un pago que todavía no se había cobrado",
      en: "A duplicate webhook could approve a payment that had not been charged yet",
    },
    context: {
      es: "Mercado Pago notifica de forma asíncrona y puede repetir o desordenar los avisos. Si el pago se pudiera aprobar directo desde «pendiente», un aviso viejo o duplicado lo daría por cobrado sin que el proveedor lo haya confirmado.",
      en: "Mercado Pago notifies asynchronously and can repeat or reorder events. If a payment could be approved straight from 'pending', a stale or duplicated event would mark it as charged before the provider confirmed it.",
    },
    decision: {
      es: "Separé las máquinas de estado por método de pago. Efectivo va de Pending a Approved directo, porque lo confirma una persona. Mercado Pago está obligado a pasar por Processing, y solo desde ahí puede aprobarse.",
      en: "I split the state machines per payment method. Cash goes straight from Pending to Approved because a person confirms it. Mercado Pago is forced through Processing, and only from there can it be approved.",
    },
    tradeoff: {
      es: "Cuesta un estado más y más tests. A cambio, un evento fuera de orden no puede cerrar un cobro que no ocurrió: la transición simplemente falla.",
      en: "It costs one extra state and more tests. In exchange, an out-of-order event cannot close a charge that never happened: the transition simply fails.",
    },
    evidence: {
      es: "Las transiciones permitidas están tabuladas por método y cubiertas con tests de los estados inválidos.",
      en: "The allowed transitions are tabulated per method and covered by tests for the invalid states.",
    },
    project: "GiuCrew",
    tags: ["Máquinas de estado", "Pagos", "Idempotencia"],
    codeFile: "Payment.cs — la transición depende del método",
    code: `public void MarkAsProcessing()
{
    // Solo Mercado Pago pasa por Processing.
    EnsureMethod(PaymentMethod.MercadoPago);
    EnsureStatus(PaymentStatus.Pending);

    ChangeStatus(PaymentStatus.Processing, "Payment processing started.");
}

public void Approve()
{
    EnsureCanBeApprovedOrRejected();
    ChangeStatus(PaymentStatus.Approved, "Payment approved.");
}

private void EnsureCanBeApprovedOrRejected()
{
    // Efectivo: lo confirma una persona desde Pending.
    if (Method == PaymentMethod.Cash)
    {
        EnsureStatus(PaymentStatus.Pending);
        return;
    }

    // Mercado Pago: el webhook solo vale desde Processing,
    // asi un evento duplicado o fuera de orden no aprueba nada.
    EnsureStatus(PaymentStatus.Processing);
}`,
  },
  {
    id: "ai-garnish",
    problem: {
      es: "Sumar IA al puntaje lo volvía impredecible y caro de auditar",
      en: "Adding AI to the score made it unpredictable and hard to audit",
    },
    context: {
      es: "Al construir RepoLens, la tentación era que el modelo de lenguaje decidiera parte de la nota. Pero un número que cambia entre ejecuciones no sirve para comparar repositorios ni para defender una mejora.",
      en: "While building RepoLens, the temptation was to let the language model decide part of the score. But a number that changes between runs is useless for comparing repositories or defending an improvement.",
    },
    decision: {
      es: "El puntaje sale solo de reglas determinísticas que corren sin red. La IA escribe un resumen en prosa y nunca suma ni resta puntos. Si la IA falla, la auditoría se devuelve igual.",
      en: "The score comes only from deterministic rules that run offline. The AI writes a prose summary and never adds or removes points. If the AI fails, the audit is still returned.",
    },
    tradeoff: {
      es: "Renuncié a que la nota «entienda» el contexto del código. A cambio, el mismo repositorio siempre da el mismo número, y cada punto se puede rastrear hasta una regla legible.",
      en: "I gave up having the score 'understand' code context. In exchange, the same repository always yields the same number, and every point traces back to a readable rule.",
    },
    evidence: {
      es: "Cada regla no puede pasarse del techo de su categoría, y el evaluador vuelve a recortar el total. Una regla con un bug no puede empujar la nota por encima de 100.",
      en: "Each rule cannot exceed its category ceiling, and the evaluator re-clamps the total. A buggy rule cannot push the score above 100.",
    },
    project: "RepoLens",
    tags: ["IA aplicada", "Determinismo", "Diseño de producto"],
    codeFile: "AuditEvaluator.cs — el total se recorta al final",
    code: `public RepoAudit Evaluate(RepoSnapshot snapshot)
{
    ArgumentNullException.ThrowIfNull(snapshot);

    var outcomes = _rules.Select(rule => rule.Evaluate(snapshot)).ToList();

    var earned = outcomes.Sum(o => o.EarnedPoints);

    // Cada regla ya recorta al techo de su categoria.
    // El evaluador vuelve a recortar el total, asi una regla
    // con un bug no puede empujar el score por encima de 100.
    var score = Math.Clamp(earned, 0, ScoreWeights.TotalMax);

    var breakdown = outcomes
        .GroupBy(o => o.Category)
        .Select(g => new ScoreBreakdown(
            g.Key,
            ScoreWeights.MaxFor(g.Key),
            g.Sum(x => x.EarnedPoints)))
        .ToList();

    return new RepoAudit(snapshot, score, breakdown, findings);
}`,
  },
  {
    id: "invariant-owner",
    problem: {
      es: "Una regla de negocio estaba en la capa equivocada",
      en: "A business rule was living in the wrong layer",
    },
    context: {
      es: "«Un cliente tiene como máximo una dirección predeterminada». Lo natural parecía ponerlo en la entidad Address. Pero una Address aislada no conoce a sus hermanas, así que no puede garantizarlo.",
      en: "'A customer has at most one default address.' The natural move seemed to put it in the Address entity. But an isolated Address doesn't know its siblings, so it cannot enforce it.",
    },
    decision: {
      es: "Dejé la unicidad en la capa de aplicación, que es la que ve el conjunto, y en la base con un índice único parcial. Address solo valida lo que sí puede saber de sí misma.",
      en: "I left uniqueness in the application layer, which sees the whole set, backed by a partial unique index. Address only validates what it can actually know about itself.",
    },
    tradeoff: {
      es: "La regla queda en dos lugares y hay que testearla en ambos. La alternativa, meterle una colección de hermanas a la entidad, la acoplaba a un agregado que no le corresponde.",
      en: "The rule lives in two places and has to be tested in both. The alternative, giving the entity a collection of siblings, coupled it to an aggregate it doesn't belong to.",
    },
    evidence: {
      es: "El propio README documenta por qué la regla no vive en el dominio, con el caso concreto que lo justifica.",
      en: "The project README documents why the rule does not live in the domain, with the concrete case that justifies it.",
    },
    project: "GiuCrew",
    tags: ["DDD", "Límites de capas", "Modelado"],
  },
  {
    id: "money-decimal",
    problem: {
      es: "Dos entidades validaban el dinero distinto y podían divergir",
      en: "Two entities validated money differently and could drift apart",
    },
    context: {
      es: "Product y OrderItem manejan importes. Si cada uno validaba por su cuenta «mayor a cero y hasta dos decimales», era cuestión de tiempo que una quedara desactualizada respecto de la otra.",
      en: "Product and OrderItem both handle amounts. If each validated 'greater than zero, up to two decimals' on its own, it was only a matter of time before one drifted from the other.",
    },
    decision: {
      es: "Extraje la validación monetaria a una sola pieza compartida, y el importe se guarda como decimal con dos decimales, nunca como float.",
      en: "I extracted money validation into a single shared piece, and amounts are stored as decimal with two decimal places, never float.",
    },
    tradeoff: {
      es: "Menos libertad para que cada entidad tenga su propia regla. A cambio, la regla del dinero se define una vez y no hay dos versiones de la verdad.",
      en: "Less freedom for each entity to have its own rule. In exchange, the money rule is defined once and there are not two versions of the truth.",
    },
    evidence: {
      es: "La regla vive en una validación compartida y se prueba desde ambas entidades.",
      en: "The rule lives in a shared validation and is tested from both entities.",
    },
    project: "GiuCrew",
    tags: ["Refactor", "Precisión", "DRY con criterio"],
  },
  {
    id: "pci-scope",
    problem: {
      es: "Guardar datos de tarjeta habría hecho al proyecto responsable de una filtración",
      en: "Storing card data would have made the project liable for a breach",
    },
    context: {
      es: "Los clientes querían guardar su método de pago para comprar más rápido. Lo obvio era persistir la tarjeta. Eso obliga a cumplir PCI-DSS y convierte al proyecto en custodio de datos que no puede proteger.",
      en: "Customers wanted to save their payment method to buy faster. The obvious move was to persist the card. That forces PCI-DSS compliance and turns the project into custodian of data it cannot protect.",
    },
    decision: {
      es: "El sistema guarda solo un identificador opaco que devuelve el proveedor, más los últimos cuatro dígitos y la marca. El número y el código de seguridad nunca pasan por nuestra base.",
      en: "The system stores only an opaque identifier returned by the provider, plus the last four digits and the brand. The number and security code never touch our database.",
    },
    tradeoff: {
      es: "Menos control sobre el ciclo de vida del método guardado, y dependemos del proveedor para cobrar. A cambio, el riesgo de filtración de tarjetas desaparece del alcance del proyecto.",
      en: "Less control over the saved method's lifecycle, and we depend on the provider to charge. In exchange, the risk of card leakage leaves the project's scope entirely.",
    },
    evidence: {
      es: "Está escrito como decisión explícita, con lo que queda pendiente de definir en vez de darlo por resuelto.",
      en: "It is written as an explicit decision, listing what remains undefined instead of pretending it is solved.",
    },
    project: "GiuCrew",
    tags: ["Seguridad", "Alcance", "Riesgo"],
  },
  {
    id: "xss-image",
    problem: {
      es: "Una URL de imagen podía ser un vector de inyección",
      en: "An image URL could be an injection vector",
    },
    context: {
      es: "El catálogo acepta una URL de imagen por producto. Si se validara solo que «no esté vacía», alguien podría guardar un esquema javascript: o data: y ejecutar código donde se renderice la imagen.",
      en: "The catalog accepts an image URL per product. If it only validated 'not empty', someone could store a javascript: or data: scheme and execute code wherever the image renders.",
    },
    decision: {
      es: "La validación exige una URL absoluta http o https y rechaza cualquier otro esquema, antes de que el valor llegue a la base.",
      en: "Validation requires an absolute http or https URL and rejects every other scheme, before the value ever reaches the database.",
    },
    tradeoff: {
      es: "Rechaza formatos legítimos como imágenes embebidas en base64. A cambio, cierra una superficie de ataque que la mayoría de los CRUD dejan abierta.",
      en: "It rejects legitimate formats like base64-embedded images. In exchange, it closes an attack surface most CRUDs leave open.",
    },
    evidence: {
      es: "La regla se valida en la entidad, no en el controlador, así que ningún endpoint puede saltearla.",
      en: "The rule is enforced in the entity, not the controller, so no endpoint can bypass it.",
    },
    project: "GiuCrew",
    tags: ["Seguridad", "Validación", "OWASP"],
  },
];
