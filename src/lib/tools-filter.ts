/**
 * Client behaviour for the /tools/ directory: search, category filter,
 * sorting, and the two-tool comparison panel.
 */
export function initToolsFilter(): void {
    const root = document.querySelector<HTMLElement>("[data-tools-controls]");
    const grid = document.querySelector<HTMLElement>("[data-tools-grid]");
    if (!root || !grid) return;
    if (root.dataset.toolsBound === "1") return;
    root.dataset.toolsBound = "1";

    const input = root.querySelector<HTMLInputElement>("[data-tools-filter]");
    const sortSelect = root.querySelector<HTMLSelectElement>("[data-tools-sort]");
    const countEl = root.querySelector<HTMLElement>("[data-tools-count]");
    const chips = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-tools-cat]"));
    const items = Array.from(grid.querySelectorAll<HTMLElement>("[data-tool-item]"));
    const empty = document.querySelector<HTMLElement>("[data-tools-empty]");
    const clearBtn = document.querySelector<HTMLButtonElement>("[data-tools-clear]");

    let activeCategory = "all";

    const applySort = () => {
      const mode = sortSelect?.value ?? "featured";
      const sorted = [...items].sort((a, b) => {
        if (mode === "az") return (a.dataset.name ?? "").localeCompare(b.dataset.name ?? "");
        const featuredDelta = Number(b.dataset.featured ?? "0") - Number(a.dataset.featured ?? "0");
        if (featuredDelta !== 0) return featuredDelta;
        return (a.dataset.name ?? "").localeCompare(b.dataset.name ?? "");
      });
      const fragment = document.createDocumentFragment();
      sorted.forEach((item) => fragment.appendChild(item));
      grid.appendChild(fragment);
    };

    const apply = () => {
      const rawQuery = input?.value.trim().toLowerCase() ?? "";
      const tokens = rawQuery.split(/\s+/).filter(Boolean);
      const wasHidden = new Map(items.map((item) => [item, item.hidden]));
      let visibleCount = 0;

      items.forEach((item) => {
        const matchesCategory =
          activeCategory === "all" || item.dataset.category === activeCategory;
        const haystack = item.dataset.haystack ?? "";
        const matchesQuery = tokens.every((token) => haystack.includes(token));
        const show = matchesCategory && matchesQuery;
        if (show) {
          visibleCount += 1;
          item.hidden = false;
          if (wasHidden.get(item) === true) {
            item.classList.remove("anim-fade-up");
            void item.offsetWidth;
            item.classList.add("anim-fade-up");
          }
        } else {
          item.hidden = true;
          item.classList.remove("anim-fade-up");
        }
      });

      chips.forEach((chip) => {
        chip.setAttribute("aria-pressed", String(chip.dataset.toolsCat === activeCategory));
      });

      if (countEl) {
        const template =
          countEl.dataset.countTemplate ?? "Showing {shown} of {total} tools";
        countEl.textContent = template
          .replace("{shown}", String(visibleCount))
          .replace("{total}", String(items.length));
      }
      if (empty) empty.hidden = visibleCount > 0;
      grid.hidden = visibleCount === 0;
      grid.classList.toggle("mt-8", visibleCount > 0);
    };

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        activeCategory = chip.dataset.toolsCat ?? "all";
        apply();
      });
    });

    input?.addEventListener("input", apply);
    input?.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && input.value) {
        input.value = "";
        apply();
      }
    });

    sortSelect?.addEventListener("change", () => {
      applySort();
      apply();
    });

    clearBtn?.addEventListener("click", () => {
      activeCategory = "all";
      if (input) input.value = "";
      apply();
      input?.focus();
    });

    // Support deep links such as /tools/?category=timers-clocks
    const params = new URLSearchParams(location.search);
    const requestedCategory = params.get("category");
    if (requestedCategory && chips.some((chip) => chip.dataset.toolsCat === requestedCategory)) {
      activeCategory = requestedCategory;
    }
    const requestedQuery = params.get("q");
    if (requestedQuery && input) input.value = requestedQuery;

    // Comparison mode: select two tools to compare
    const compareTool1 = document.getElementById("compare-tool1") as HTMLSelectElement;
    const compareTool2 = document.getElementById("compare-tool2") as HTMLSelectElement;
    const compareGo = document.getElementById("compare-go") as HTMLButtonElement;
    const compare1Details = document.getElementById("compare1-details") as HTMLDivElement;
    const compare2Details = document.getElementById("compare2-details") as HTMLDivElement;
    const comparisonSection = document.getElementById("mp-comparison") as HTMLDivElement;

    function updateComparisonDetails(select: HTMLSelectElement, detailsDiv: HTMLDivElement): void {
      const option = select.selectedOptions[0];
      const data = option?.dataset;
      detailsDiv.replaceChildren();
      if (!select.value || !data?.name) {
        if (select.value) {
          const p = document.createElement("p");
          p.textContent = comparisonSection?.dataset.labelNotfound ?? "";
          detailsDiv.append(p);
        }
        return;
      }
      const nameP = document.createElement("p");
      const strong = document.createElement("strong");
      strong.textContent = data.name;
      nameP.append(strong);
      const meta = (label: string | undefined, value: string) => {
        const p = document.createElement("p");
        p.className = "text-xs text-ink-secondary";
        p.textContent = `${label ?? ""} ${value}`.trim();
        return p;
      };
      const summaryP = document.createElement("p");
      summaryP.className = "text-xs text-ink-secondary truncated";
      summaryP.textContent = data.summary ?? "";
      detailsDiv.append(
        nameP,
        meta(comparisonSection?.dataset.labelCategory, data.category ?? ""),
        meta(comparisonSection?.dataset.labelRoute, data.route ?? ""),
        summaryP,
      );
    }

    function applyComparison(): void {
      const tool1 = compareTool1.value;
      const tool2 = compareTool2.value;
      updateComparisonDetails(compareTool1, compare1Details);
      updateComparisonDetails(compareTool2, compare2Details);
      comparisonSection.classList.toggle("hidden", !tool1 || !tool2);
    }

    compareTool1?.addEventListener("change", applyComparison);
    compareTool2?.addEventListener("change", applyComparison);
    compareGo?.addEventListener("click", applyComparison);

    // Initialize
    applyComparison();

    applySort();
    apply();
}
