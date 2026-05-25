import type { StoreAddress, StoreCustomer } from "@/types/storefront";

export const mockCustomer: StoreCustomer = {
  id: "cus_beta_bern",
  email: "cliente.beta@bernokuleka.com",
  firstName: "Cliente",
  lastName: "Beta",
  phone: "+244 946 718 952",
  shippingAddresses: [
    {
      firstName: "Cliente",
      lastName: "Beta",
      address1: "Kilamba, Centralidade KK 5000, Bloco C",
      city: "Belas",
      province: "Luanda",
      countryCode: "AO",
      phone: "+244 946 718 952"
    }
  ]
};

export function getStoreCustomer(): StoreCustomer {
  return mockCustomer;
}

export function getCustomerAddresses(): StoreAddress[] {
  return mockCustomer.shippingAddresses ?? [];
}

