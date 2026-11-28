import { AxiosError, type AxiosResponse } from "axios";
import { describe, expect, it } from "vitest";

import { getApiErrorMessage } from "./api-error";

function axiosError(status: number, message: string) {
  const response = {
    status,
    data: { message },
  } as AxiosResponse<{ message: string }>;

  return new AxiosError(message, undefined, undefined, undefined, response);
}

describe("getApiErrorMessage", () => {
  it("usa a mensagem da API quando ela é segura", () => {
    expect(getApiErrorMessage(axiosError(400, "Confira os campos."), "Fallback")).toBe(
      "Confira os campos.",
    );
  });

  it("mascara status que podem revelar dados de terceiros", () => {
    expect(
      getApiErrorMessage(axiosError(409, "E-mail já cadastrado."), "Não foi possível criar sua conta.", [409]),
    ).toBe("Não foi possível criar sua conta.");
  });
});
