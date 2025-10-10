import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export type Product = {
  id: string;
  title: string;
  price: number;
  image?: string;
  description?: string;
};

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({ query: () => "products" }),
    getProduct: builder.query<Product, string>({
      query: (id) => `product/${id}`,
    }),
  }),
});

export const { useGetProductsQuery, useGetProductQuery } = api;
