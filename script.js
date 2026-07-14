const menuItems = [
  { c: "Entradas", n: "Rolos de Primavera com vegetais", e: "Vegetable spring rolls", p: "150 MT" },
  { c: "Entradas", n: "Rolos de Primavera com frango", e: "Chicken spring rolls", p: "250 MT" },
  { c: "Entradas", n: "Rolos de Primavera com camarão", e: "Shrimp spring rolls", p: "300 MT" },
  { c: "Entradas", n: "Omelete à tailandesa", e: "Thai omelette", p: "250 MT" },
  { c: "Entradas", n: "Thung Thong de frango", e: "Frango temperado em massa crocante", p: "300 MT" },
  { c: "Entradas", n: "Moelas de galinha fritas com alho", e: "Com alho e pimenta preta", p: "280 MT" },
  { c: "Entradas", n: "Asas de galinha fritas", e: "Com molho de peixe", p: "300 MT" },
  { c: "Entradas", n: "Filete de galinha frito", e: "Com molho de vinho tinto", p: "420 MT" },
  { c: "Entradas", n: "Lulas fritas", e: "Com molho doce e picante", p: "395 MT" },
  { c: "Entradas", n: "Bife temperado frito", e: "Fried seasoned beef", p: "495 MT" },
  { c: "Entradas", n: "Satay — espetada de frango", e: "Chicken satay", p: "395 MT" },
  { c: "Entradas", n: "Pão frito com frango moído", e: "Deep-fried minced chicken toast", p: "350 MT" },
  { c: "Entradas", n: "Frango de Banguecoque", e: "Asas fritas picantes", p: "580 MT" },
  { c: "Entradas", n: "Appetizer Set A", e: "Chicken Bangkok + cerveja média de pressão", p: "450 MT" },
  { c: "Entradas", n: "Appetizer Set B", e: "Bife temperado frito + copo de vinho da casa", p: "650 MT" },

  { c: "Sopas", n: "Tom Yum", e: "Sopa tailandesa aromática, azeda e picante", p: "350 MT" },
  { c: "Sopas", n: "Sopa de ovo frito com frango", e: "Fried egg soup", p: "300 MT" },
  { c: "Sopas", n: "Tom Kha", e: "Galangal, leite de coco, frango, lima e malagueta", p: "300 MT" },
  { c: "Sopas", n: "Sopa de mistura de legumes", e: "Mixed vegetable soup", p: "250 MT" },
  { c: "Sopas", n: "Sopa de tofu", e: "Tofu soup", p: "250 MT" },
  { c: "Sopas", n: "Tom Zab", e: "Sopa picante com bife", p: "325 MT" },

  { c: "Caril", n: "Caril verde", e: "Frango ou bife · servido com arroz", p: "695 MT" },
  { c: "Caril", n: "Caril vermelho", e: "Frango ou bife · servido com arroz", p: "695 MT" },
  { c: "Caril", n: "Caril Massaman", e: "Frango ou bife · servido com arroz", p: "695 MT" },
  { c: "Caril", n: "Caril Pa-nang", e: "Frango ou bife · servido com arroz", p: "695 MT" },
  { c: "Caril", n: "Caril amarelo", e: "Frango ou bife · servido com arroz", p: "695 MT" },
  { c: "Caril", n: "Caril de peito de pato grelhado", e: "Com ananás · servido com arroz", p: "850 MT" },

  { c: "Saladas", n: "Salada picante com massa fina e camarão", e: "Spicy mung bean noodle salad", p: "550 MT" },
  { c: "Saladas", n: "Salada picante com marisco", e: "Spicy seafood salad", p: "695 MT" },
  { c: "Saladas", n: "Salada picante com frango ou bife", e: "Spicy chicken or beef salad", p: "495 MT" },
  { c: "Saladas", n: "Salada picante com camarão frito", e: "Spicy salad with crispy prawns", p: "550 MT" },
  { c: "Saladas", n: "Salada picante com frango moído", e: "Spicy savoury chopped chicken salad", p: "550 MT" },
  { c: "Saladas", n: "Salada picante de pepino", e: "Spicy cucumber salad", p: "450 MT" },
  { c: "Saladas", n: "Salada picante à Spicy Thai", e: "Spicy Thai salad", p: "450 MT" },
  { c: "Saladas", n: "Salada Spicy Thai com camarão", e: "Spicy Thai salad with prawns", p: "595 MT" },

  { c: "Wok", n: "Frango ou bife com pasta de malagueta", e: "Stir-fried with chilli paste", p: "650 MT" },
  { c: "Wok", n: "Frango ou bife com molho de caril", e: "Stir-fried with curry powder", p: "650 MT" },
  { c: "Wok", n: "Frango ou bife com cogumelos", e: "Stir-fried with mushrooms", p: "695 MT" },
  { c: "Wok", n: "Frango ou bife com brócolos", e: "Stir-fried with broccoli", p: "695 MT" },
  { c: "Wok", n: "Lulas com manjericão picante", e: "Stir-fried squid with spicy basil", p: "650 MT" },
  { c: "Wok", n: "Frango ou bife com molho de ostras", e: "Stir-fried with oyster sauce", p: "650 MT" },
  { c: "Wok", n: "Mistura de legumes salteados", e: "Stir-fried mixed vegetables", p: "400 MT" },
  { c: "Wok", n: "Marisco com vegetais e massa fina", e: "Stir-fried seafood with mung bean noodles", p: "1.190 MT" },
  { c: "Wok", n: "Frango ou bife com gengibre", e: "Stir-fried with ginger", p: "695 MT" },
  { c: "Wok", n: "Marisco agridoce", e: "Sweet & sour seafood", p: "1.190 MT" },
  { c: "Wok", n: "Frango com castanha de caju", e: "Stir-fried chicken with cashew nuts", p: "695 MT" },
  { c: "Wok", n: "Frango ou bife com alho e pimenta preta", e: "Stir-fried with garlic & black pepper", p: "695 MT" },
  { c: "Wok", n: "Frango ou bife com couve chinesa", e: "Stir-fried with Chinese kale", p: "650 MT" },

  { c: "Marisco", n: "Filetes de peixe com salada picante", e: "Fried fish fillets with Spicy Thai salad", p: "950 MT" },
  { c: "Marisco", n: "Filetes de peixe com molho doce e picante", e: "Fried fish fillets with sweet chilli", p: "950 MT" },
  { c: "Marisco", n: "Filetes de peixe com alho e pimenta preta", e: "Fried fish fillets", p: "950 MT" },
  { c: "Marisco", n: "Peixe a vapor com molho de soja", e: "Steamed fish with soy sauce", p: "1.500 MT/kg" },
  { c: "Marisco", n: "Peixe a vapor com limão e malagueta", e: "Steamed fish with lemon & chilli", p: "1.500 MT/kg" },
  { c: "Marisco", n: "Filetes de peixe com molho picante", e: "Fried fish fillets with spicy sauce", p: "950 MT" },
  { c: "Marisco", n: "Filetes de peixe com tempero Tom Yum", e: "Com especiarias secas Tom Yum", p: "950 MT" },
  { c: "Marisco", n: "Camarão com alho e pimenta preta", e: "Fried prawns", p: "1.100 MT" },
  { c: "Marisco", n: "Camarão com molho doce e picante", e: "Fried prawns with sweet chilli", p: "1.100 MT" },
  { c: "Marisco", n: "Camarão com leite de coco e tomate", e: "Fried prawns with coconut milk & tomato", p: "1.100 MT" },
  { c: "Marisco", n: "Camarão com massa fina", e: "Roasted prawns with mung bean noodles", p: "1.100 MT" },
  { c: "Marisco", n: "Caranguejo com pasta de malagueta", e: "Stir-fried crab with chilli paste", p: "1.850 MT" },
  { c: "Marisco", n: "Caranguejo com molho de pimenta preta", e: "Stir-fried crab with black pepper", p: "1.850 MT" },
  { c: "Marisco", n: "Caranguejo com molho de caril", e: "Stir-fried crab with curry powder", p: "1.850 MT" },
  { c: "Marisco", n: "Caranguejo com alho e pimenta preta", e: "Stir-fried crab", p: "1.850 MT" },
  { c: "Marisco", n: "Caranguejo com massa fina", e: "Roasted crab with mung bean noodles", p: "1.850 MT" },
  { c: "Marisco", n: "Mexilhões com molho picante", e: "Stir-fried mussels", p: "780 MT" },
  { c: "Marisco", n: "Amêijoas com pasta de malagueta", e: "Stir-fried clams", p: "550 MT" },

  { c: "Pratos completos", n: "Pad Thai com frango ou bife", e: "Massa salteada à tailandesa", p: "750 MT" },
  { c: "Pratos completos", n: "Massa com frango ou bife e molho de soja", e: "Stir-fried noodles", p: "650 MT" },
  { c: "Pratos completos", n: "Massa com frango ou bife e molho gravy", e: "Stir-fried noodles with gravy", p: "650 MT" },
  { c: "Pratos completos", n: "Massa com frango ou bife e molho de caril", e: "Stir-fried noodles with curry", p: "650 MT" },
  { c: "Pratos completos", n: "Arroz frito com frango ou bife e ovo", e: "Fried rice", p: "495 MT" },
  { c: "Pratos completos", n: "Arroz frito com frango ou bife, ovo e ananás", e: "Pineapple fried rice", p: "550 MT" },
  { c: "Pratos completos", n: "Arroz frito picante com frango ou bife", e: "Fried rice with spicy sauce", p: "650 MT" },
  { c: "Pratos completos", n: "Arroz frito com pasta de caril verde", e: "Frango ou bife", p: "650 MT" },
  { c: "Pratos completos", n: "Arroz frito com pasta de caril vermelho", e: "Frango ou bife", p: "650 MT" },
  { c: "Pratos completos", n: "Arroz frito com pasta de malagueta", e: "Frango ou bife", p: "650 MT" },
  { c: "Pratos completos", n: "Arroz frito com molho de caril", e: "Frango ou bife", p: "650 MT" },
  { c: "Pratos completos", n: "Khao Pad Kapow", e: "Frango ou bife com manjericão, arroz e ovo frito", p: "650 MT" },
  { c: "Pratos completos", n: "Arroz com frango ou bife e molho de ostras", e: "Stir-fried, servido sobre arroz", p: "650 MT" },
  { c: "Pratos completos", n: "Arroz com frango ou bife, alho e pimenta preta", e: "Stir-fried, servido sobre arroz", p: "650 MT" },

  { c: "Extras", n: "Arroz pequeno", e: "Prato", p: "100 MT" },
  { c: "Extras", n: "Arroz grande", e: "Tigela", p: "250 MT" },
  { c: "Extras", n: "Massa branca", e: "Noodles", p: "200 MT" },
  { c: "Extras", n: "Frango ou bife extra", e: "Proteína adicional", p: "150 MT" },
  { c: "Extras", n: "Camarão extra", e: "Proteína adicional", p: "250 MT" },
  { c: "Extras", n: "Sobremesa tradicional tailandesa do dia", e: "Consulte a equipa", p: "Sob consulta" },
  { c: "Extras", n: "Sobremesa Spicy Thai", e: "Consulte o menu do dia", p: "Sob consulta" }
];

const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navLinks = document.querySelector("[data-nav-links]");
const menuSearch = document.querySelector("[data-menu-search]");
const menuTabs = document.querySelector("[data-menu-tabs]");
const menuResults = document.querySelector("[data-menu-results]");
const menuEmpty = document.querySelector("[data-menu-empty]");
const reservationForm = document.querySelector("[data-reservation-form]");
const dateInput = document.querySelector("[data-date-input]");

let activeCategory = "Todos";

function updateHeader() {
  header?.classList.toggle("is-scrolled", window.scrollY > 16);
}

function closeNavigation() {
  navLinks?.classList.remove("is-open");
  navToggle?.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

navToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
});

navLinks?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNavigation));
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

function createMenuTabs() {
  if (!menuTabs) return;
  const categories = ["Todos", ...new Set(menuItems.map((item) => item.c))];
  menuTabs.innerHTML = categories.map((category) => `
    <button type="button" class="${category === activeCategory ? "is-active" : ""}" data-category="${category}">${category}</button>
  `).join("");

  menuTabs.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      menuTabs.querySelectorAll("button").forEach((tab) => tab.classList.toggle("is-active", tab === button));
      renderMenu();
    });
  });
}

function normalise(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function renderMenu() {
  if (!menuResults) return;
  const query = normalise(menuSearch?.value.trim() || "");
  const filtered = menuItems.filter((item) => {
    const categoryMatch = activeCategory === "Todos" || item.c === activeCategory;
    const textMatch = !query || normalise(`${item.n} ${item.e} ${item.c}`).includes(query);
    return categoryMatch && textMatch;
  });

  menuResults.innerHTML = filtered.map((item) => `
    <article class="menu-item">
      <div><h3>${item.n}</h3><p>${item.e}</p></div>
      <strong>${item.p}</strong>
    </article>
  `).join("");
  menuEmpty.hidden = filtered.length > 0;
}

createMenuTabs();
renderMenu();
menuSearch?.addEventListener("input", renderMenu);

if (dateInput) {
  const today = new Date();
  const local = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
  dateInput.min = local;
}

reservationForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(reservationForm);
  const dateValue = String(data.get("date"));
  const formattedDate = dateValue ? new Date(`${dateValue}T12:00:00`).toLocaleDateString("pt-MZ", { day: "2-digit", month: "2-digit", year: "numeric" }) : "";
  const message = [
    "Olá Spicy Thai! Gostaria de pedir uma reserva:",
    "",
    `Nome: ${data.get("name")}`,
    `Telefone: ${data.get("phone")}`,
    `Data: ${formattedDate}`,
    `Hora: ${data.get("time")}`,
    `Número de pessoas: ${data.get("guests")}`,
    data.get("notes") ? `Observações: ${data.get("notes")}` : "",
    "",
    "Podem, por favor, confirmar a disponibilidade?"
  ].filter(Boolean).join("\n");

  window.open(`https://wa.me/258843099993?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

const observer = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 })
  : null;

document.querySelectorAll(".reveal").forEach((element) => {
  if (observer) observer.observe(element);
  else element.classList.add("is-visible");
});

document.querySelector("[data-year]").textContent = new Date().getFullYear();
