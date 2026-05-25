export const countries = [
  { code: "AO", name: "Angola", dialCode: "+244", timezoneHints: ["Africa/Luanda"] },
  { code: "NG", name: "Nigéria", dialCode: "+234", timezoneHints: ["Africa/Lagos"] },
  { code: "PT", name: "Portugal", dialCode: "+351", timezoneHints: ["Europe/Lisbon"] },
  { code: "BR", name: "Brasil", dialCode: "+55", timezoneHints: ["America/Sao_Paulo"] },
  { code: "US", name: "Estados Unidos", dialCode: "+1", timezoneHints: ["America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles"] },
  { code: "ZA", name: "África do Sul", dialCode: "+27", timezoneHints: ["Africa/Johannesburg"] },
  { code: "MZ", name: "Moçambique", dialCode: "+258", timezoneHints: ["Africa/Maputo"] },
  { code: "CV", name: "Cabo Verde", dialCode: "+238", timezoneHints: ["Atlantic/Cape_Verde"] }
];

export const paymentMethods = [
  {
    id: "referencia",
    name: "Referência",
    description: "Pagamento por referência gerada após confirmação."
  },
  {
    id: "multicaixa",
    name: "Multicaixa Express",
    description: "Confirme no telemóvel com o número associado."
  },
  {
    id: "transferencia",
    name: "Transferência bancária",
    description: "Receba os dados bancários e envie o comprovativo."
  },
  {
    id: "cash",
    name: "Pagamento na entrega",
    description: "Disponível para zonas cobertas pela entrega local."
  },
  {
    id: "card",
    name: "Cartão",
    description: "Preparado para gateway de pagamento."
  },
  {
    id: "wallet",
    name: "Carteira digital",
    description: "Reservado para integrações futuras."
  }
];

export const deliveryMethods = [
  {
    id: "standard",
    name: "Entrega padrão",
    description: "Entrega em Luanda entre 24h e 48h após confirmação.",
    price: 2500
  },
  {
    id: "express",
    name: "Entrega express",
    description: "Prioridade de expedição para zonas cobertas.",
    price: 4500
  },
  {
    id: "province",
    name: "Entrega para província",
    description: "Envio por transportadora parceira, prazo sob confirmação.",
    price: 5500
  },
  {
    id: "pickup",
    name: "Levantar na loja",
    description: "Recolha em Kilamba, Centralidade KK 5000, Bloco C.",
    price: 0
  }
];
