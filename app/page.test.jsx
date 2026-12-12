import { afterEach, describe, expect, test } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import Home from "./page";

describe("Home", () => {
  afterEach(cleanup);

  test("exibe o título como único cabeçalho da página", () => {
    render(<Home />);

    const headings = screen.getAllByRole("heading");

    expect(headings).toHaveLength(1);
    expect(headings[0].tagName).toBe("H1");
    expect(headings[0].textContent).toBe("Projeto em construção");
  });

  test("exibe o texto explicativo abaixo do título", () => {
    render(<Home />);

    const heading = screen.getByRole("heading", { level: 1 });
    const paragraph = heading.nextElementSibling;

    expect(paragraph.tagName).toBe("P");
    expect(paragraph.textContent).toBe(
      "Esse projeto visa explorar o desenvolvimento de software com agentes de IA, buscando extrair a melhor qualidade possível.",
    );
  });

  test("contém apenas o título e o texto explicativo", () => {
    const { container } = render(<Home />);

    expect(container.textContent).toBe(
      "Projeto em construção" +
        "Esse projeto visa explorar o desenvolvimento de software com agentes de IA, buscando extrair a melhor qualidade possível.",
    );
  });
});
