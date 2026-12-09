import { useEffect, useMemo, useRef, useState } from "react";
import { supabase } from "./lib/supabase";
import "./App.css";
import logo from "./assets/LOGO_VIIKKORAHA_tekstivarjolla.png";


const products = {
  oats: { name: "Kaurahiutaleet", pack: 1000, price: 1.49 },
  barley: { name: "Ohrahiutaleet", pack: 500, price: 1.69 },
  rice: { name: "Puuroriisi", pack: 1000, price: 2.29 },
  potatoFlour: { name: "Perunasuurimo", pack: 500, price: 2.49 },
  milk: { name: "Maito", pack: 1000, price: 1.19 },
  salt: { name: "Suola", pack: 1000, price: 0.69 },
  potato: { name: "Peruna", pack: 2000, price: 2.49 },
  banana: { name: "Banaani", pack: 1000, price: 1.79 },
  mango: { name: "Pakastemango", pack: 500, price: 3.49 },
  yogurt: { name: "Maustamaton jogurtti", pack: 1000, price: 1.99 },
  pineappleJuice: { name: "Ananasmehu", pack: 1000, price: 1.79 },
  honey: { name: "Hunaja", pack: 450, price: 3.49 },
  berries: { name: "Pakastemarjat", pack: 500, price: 3.49 },
  sunflower: { name: "Auringonkukansiemenet", pack: 200, price: 1.49 },
  oatBran: { name: "Kauralese", pack: 500, price: 1.79 },
  sugar: { name: "Sokeri", pack: 1000, price: 1.29 },
  macaroni: { name: "Makaroni", pack: 500, price: 0.49 },
  harkis: { name: "Härkäpapuvalmiste", pack: 250, price: 3.49 },
  egg: { name: "Kananmunat", pack: 500, price: 2.49 },
  onion: { name: "Sipuli", pack: 1000, price: 1.49 },
  cheese: { name: "Edamjuusto", pack: 500, price: 3.99 },
  salmon: { name: "Lohifilee", pack: 300, price: 6.99 },
  beef: { name: "Naudan keittoliha", pack: 400, price: 5.99 },
  soupVeg: { name: "Keittojuurekset, pakaste", pack: 500, price: 1.69 },
  sausage: { name: "Nakki", pack: 300, price: 1.79 },
  lightSausage: { name: "Kevytnakki", pack: 300, price: 1.79 },
  flour: { name: "Vehnäjauho", pack: 2000, price: 1.49 },
  butter: { name: "Voi", pack: 500, price: 3.49 },
  oil: { name: "Ruoanvalmistusöljy", pack: 1000, price: 2.99 },
  spinach: { name: "Pakastepinaatti", pack: 450, price: 1.99 },
  peas: { name: "Kuivatut herneet", pack: 500, price: 1.69 },
  cannedPeaSoup: { name: "Hernekeitto, säilyke", pack: 500, price: 1.49 },
  carrot: { name: "Porkkana", pack: 1000, price: 1.49 },
  cabbage: { name: "Valkokaali", pack: 1000, price: 1.99 },
  mince: { name: "Sika-nautajauheliha", pack: 400, price: 4.49 },
  soySauce: { name: "Soijakastike", pack: 150, price: 1.49 },
};
const workoutPrograms = [
  {
    id: "full-body",
    name: "Koko kehon ohjelma (2 kertaa viikossa)",
    days: [
      {
        name: "Maanantai ja torstai",
        exercises: [
          "Jalkakyykky – 3 x 10",
          "Penkkipunnerrus – 3 x 10",
          "Ylätalja – 3 x 12",
          "Pystypunnerrus – 3 x 10",
          "Reisikoukistus – 3 x 12",
          "Vatsarutistus – 3 x 15",
        ],
      },
    ],
  },
  {
    id: "two-split",
    name: "2-jakoinen ohjelma (4 kertaa viikossa)",
    days: [
      {
        name: "Maanantai ja torstai – Ylävartalo",
        exercises: [
          "Penkkipunnerrus – 3 x 10",
          "Kulmasoutu – 3 x 10",
          "Ylätalja – 3 x 12",
          "Pystypunnerrus – 3 x 10",
          "Hauiskääntö – 3 x 12",
          "Ojentajapunnerrus – 3 x 12",
        ],
      },
      {
        name: "Tiistai ja perjantai – Alavartalo",
        exercises: [
          "Jalkakyykky – 3 x 10",
          "Jalkaprässi – 3 x 12",
          "Romanialainen maastaveto – 3 x 10",
          "Reisikoukistus – 3 x 12",
          "Pohjenousu – 3 x 15",
          "Vatsarutistus – 3 x 15",
        ],
      },
    ],
  },
  {
    id: "three-split",
    name: "3-jakoinen ohjelma (3 kertaa viikossa)",
    days: [
      {
        name: "Maanantai – Rinta, olkapäät ja ojentajat",
        exercises: [
          "Penkkipunnerrus – 3 x 10",
          "Vinopenkkipunnerrus – 3 x 10",
          "Pystypunnerrus – 3 x 10",
          "Vipunostot sivulle – 3 x 12",
          "Ojentajapunnerrus – 3 x 12",
        ],
      },
      {
        name: "Keskiviikko – Selkä ja hauis",
        exercises: [
          "Ylätalja – 3 x 12",
          "Kulmasoutu – 3 x 10",
          "Alatalja – 3 x 12",
          "Face pull – 3 x 15",
          "Hauiskääntö – 3 x 12",
        ],
      },
      {
        name: "Perjantai – Jalat ja vatsa",
        exercises: [
          "Jalkakyykky – 3 x 10",
          "Jalkaprässi – 3 x 12",
          "Reisikoukistus – 3 x 12",
          "Pohjenousu – 3 x 15",
          "Vatsarutistus – 3 x 15",
        ],
      },
    ],
  },
  {
    id: "four-split",
    name: "4-jakoinen ohjelma (4 kertaa viikossa)",
    days: [
      {
        name: "Maanantai – Rinta ja ojentajat",
        exercises: [
          "Penkkipunnerrus – 3 x 10",
          "Vinopenkkipunnerrus – 3 x 10",
          "Ristikkäistalja – 3 x 12",
          "Ojentajapunnerrus – 3 x 12",
        ],
      },
      {
        name: "Tiistai – Selkä ja hauis",
        exercises: [
          "Ylätalja – 3 x 12",
          "Kulmasoutu – 3 x 10",
          "Alatalja – 3 x 12",
          "Hauiskääntö – 3 x 12",
          "Vasarakääntö – 3 x 12",
        ],
      },
      {
        name: "Torstai – Jalat",
        exercises: [
          "Jalkakyykky – 3 x 10",
          "Jalkaprässi – 3 x 12",
          "Romanialainen maastaveto – 3 x 10",
          "Reisikoukistus – 3 x 12",
          "Pohjenousu – 3 x 15",
        ],
      },
      {
        name: "Perjantai – Olkapäät ja vatsa",
        exercises: [
          "Pystypunnerrus – 3 x 10",
          "Vipunostot sivulle – 3 x 12",
          "Face pull – 3 x 15",
          "Vatsarutistus – 3 x 15",
          "Lankku – 3 x 30 sekuntia",
        ],
      },
    ],
  },
];
const meals = [
  {
    id: "vegan-oatmeal",
    name: "Vegaaninen banaanipuuro",
    kcal: 290,
    ingredients: { oats: 50, banana: 100, salt: 1 },
  },
  {
    id: "vegan-mango-smoothie",
    name: "Vegaaninen mangosmoothie",
    kcal: 220,
    ingredients: { mango: 100, banana: 100, pineappleJuice: 150 },
  },
  {
    id: "vegan-berry-smoothie",
    name: "Vegaaninen marjasmoothie",
    kcal: 310,
    ingredients: {
      berries: 100,
      banana: 100,
      sunflower: 20,
      pineappleJuice: 100,
    },
  },
  {
    id: "vegan-pea-soup",
    name: "Vegaaninen hernekeitto",
    kcal: 310,
    ingredients: { peas: 80, carrot: 50, onion: 30, salt: 1 },
  },
  {
    id: "vegan-vegetable-rice",
    name: "Kasvisriisi",
    kcal: 390,
    ingredients: { rice: 80, carrot: 50, onion: 30, oil: 10 },
  },
  {
    id: "vegan-harkis-pasta",
    name: "Vegaaninen Härkis-pasta",
    kcal: 480,
    ingredients: { macaroni: 80, harkis: 100, onion: 30, oil: 10 },
  },
  {
    id: "vegan-cabbage",
    name: "Vegaaninen kaalipata",
    kcal: 350,
    ingredients: { cabbage: 150, carrot: 50, harkis: 100, onion: 30, oil: 10 },
  },
  {
    id: "vegan-potato-soup",
    name: "Kasvis-perunakeitto",
    kcal: 320,
    ingredients: { potato: 200, soupVeg: 150, peas: 40, salt: 1 },
  },
  {
    id: "oatmeal",
    name: "Kaurapuuro",
    kcal: 228,
    ingredients: { oats: 40, milk: 150, salt: 1 },
  },
  {
    id: "barley",
    name: "Ohrapuuro",
    kcal: 105,
    ingredients: { barley: 40, salt: 1 },
  },
  {
    id: "rice-porridge",
    name: "Uuniriisipuuro",
    kcal: 282,
    ingredients: { rice: 35, milk: 250, salt: 1, butter: 4 },
  },
  {
    id: "potato-velli",
    name: "Perunavelli",
    kcal: 219,
    ingredients: { potatoFlour: 35, milk: 220, butter: 5, salt: 1 },
  },
  {
    id: "karelian-pie",
    name: "Karjalanpiirakka",
    kcal: 522,
    ingredients: { rice: 20, milk: 70, flour: 15, butter: 5 },
  },
  {
    id: "mango-smoothie",
    name: "Mangosmoothie",
    kcal: 225,
    ingredients: {
      mango: 80,
      banana: 50,
      yogurt: 100,
      pineappleJuice: 50,
      honey: 5,
    },
  },
  {
    id: "berry-smoothie",
    name: "Marjasmoothie",
    kcal: 315,
    ingredients: {
      yogurt: 150,
      berries: 60,
      sunflower: 10,
      oatBran: 10,
      sugar: 5,
    },
  },
  {
    id: "harkis-macaroni",
    name: "Härkis-makaronilaatikko",
    kcal: 378,
    ingredients: {
      macaroni: 55,
      harkis: 70,
      milk: 100,
      egg: 30,
      onion: 15,
      cheese: 15,
    },
  },
  {
    id: "salmon-macaroni",
    name: "Lohi-makaronilaatikko",
    kcal: 384,
    ingredients: {
      macaroni: 55,
      salmon: 60,
      milk: 100,
      egg: 30,
      onion: 15,
      cheese: 15,
    },
  },
  {
    id: "beef-soup",
    name: "Lihakeitto",
    kcal: 135,
    ingredients: { beef: 50, potato: 100, soupVeg: 100, onion: 15, salt: 1 },
  },
  {
    id: "sausage-soup",
    name: "Nakkikeitto",
    kcal: 189,
    ingredients: { sausage: 45, potato: 120, soupVeg: 100, onion: 15, salt: 1 },
  },
  {
    id: "light-sausage-soup",
    name: "Kevytnakkikeitto",
    kcal: 147,
    ingredients: {
      lightSausage: 45,
      potato: 120,
      soupVeg: 100,
      onion: 15,
      salt: 1,
    },
  },
  {
    id: "salmon-soup",
    name: "Lohikeitto",
    kcal: 270,
    ingredients: {
      salmon: 50,
      potato: 120,
      milk: 80,
      onion: 15,
      flour: 5,
      butter: 5,
      salt: 1,
    },
  },
  {
    id: "pea-soup-beef",
    name: "Hernekeitto naudanlihalla",
    kcal: 246,
    ingredients: { peas: 60, beef: 30, onion: 15, salt: 1 },
  },
  {
    id: "canned-pea-soup",
    name: "Hernekeitto säilykkeestä",
    kcal: 243,
    ingredients: { cannedPeaSoup: 300 },
  },
  {
    id: "spinach-soup",
    name: "Pinaattikeitto",
    kcal: 174,
    ingredients: { spinach: 80, milk: 150, flour: 10, butter: 5, salt: 1 },
  },
  {
    id: "omelet",
    name: "Talonpoikaismunakas",
    kcal: 474,
    ingredients: {
      egg: 100,
      potato: 100,
      sausage: 50,
      onion: 25,
      oil: 5,
      salt: 1,
    },
  },
  {
    id: "tamago",
    name: "Japanilainen munakas",
    kcal: 579,
    ingredients: { egg: 150, sugar: 5, soySauce: 10, oil: 5 },
  },
  {
    id: "beef-cabbage",
    name: "Kaalilaatikko naudanlihalla",
    kcal: 264,
    ingredients: {
      cabbage: 120,
      carrot: 30,
      mince: 70,
      onion: 25,
      oil: 5,
      salt: 1,
    },
  },
  {
    id: "mixed-cabbage",
    name: "Kaalilaatikko sika-naudalla",
    kcal: 321,
    ingredients: {
      cabbage: 120,
      carrot: 30,
      mince: 70,
      onion: 25,
      oil: 5,
      salt: 1,
    },
  },
];

const breakfastIds = new Set([
  "vegan-oatmeal",
  "vegan-mango-smoothie",
  "vegan-berry-smoothie",
  "oatmeal",
  "barley",
  "rice-porridge",
  "potato-velli",
  "mango-smoothie",
  "berry-smoothie",
]);

const mealTypes = [
  { id: "breakfast", label: "Aamiainen", icon: "☀️" },
  { id: "lunch", label: "Lounas", icon: "🥗" },
  { id: "dinner", label: "Päivällinen", icon: "🍲" },
];

const weekdays = ["Ma", "Ti", "Ke", "To", "Pe", "La", "Su"];
const STORAGE_KEY = "arki-app-v3";

function normalizePlan(rawPlan) {
  if (!rawPlan || typeof rawPlan !== "object") return {};

  return Object.fromEntries(
    Object.entries(rawPlan).map(([dateKey, value]) => {
      if (typeof value === "string") {
        return [dateKey, { breakfast: "", lunch: value, dinner: "" }];
      }

      return [
        dateKey,
        {
          breakfast: value?.breakfast ?? "",
          lunch: value?.lunch ?? "",
          dinner: value?.dinner ?? "",
        },
      ];
    }),
  );
}

function readSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
    return {
      budget: saved.budget ?? 100,
      prices: saved.prices ?? {},
      plan: normalizePlan(saved.plan),
    };
  } catch {
    return { budget: 100, prices: {}, plan: {} };
  }
}

function mondayOf(date) {
  const result = new Date(date);
  result.setHours(12, 0, 0, 0);
  result.setDate(result.getDate() - ((result.getDay() + 6) % 7));
  return result;
}

function dayKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function euro(value) {
  return `${value.toFixed(2).replace(".", ",")} €`;
}

function shuffle(items) {
  const result = [...items];

  for (let index = result.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[randomIndex]] = [result[randomIndex], result[index]];
  }

  return result;
}

function mealsForType(type, diet = "all") {
  const excludedIngredients = {
    all: [],
    vegetarian: [
      "beef",
      "mince",
      "salmon",
      "sausage",
      "lightSausage",
      "cannedPeaSoup",
    ],
    vegan: [
      "beef",
      "mince",
      "salmon",
      "sausage",
      "lightSausage",
      "cannedPeaSoup",
      "milk",
      "butter",
      "egg",
      "cheese",
      "yogurt",
      "honey",
    ],
    lactoseFree: [
      "milk",
      "butter",
      "cheese",
      "yogurt",
      "sausage",
      "lightSausage",
      "cannedPeaSoup",
      "harkis",
    ],
    glutenFree: [
      "flour",
      "barley",
      "macaroni",
      "soySauce",
      "oats",
      "oatBran",
      "sausage",
      "lightSausage",
      "harkis",
      "cannedPeaSoup",
    ],
  };

  return meals.filter((meal) => {
    const correctType =
      type === "breakfast"
        ? breakfastIds.has(meal.id)
        : !breakfastIds.has(meal.id);

    const correctDiet = !Object.keys(meal.ingredients).some((ingredient) =>
      excludedIngredients[diet].includes(ingredient),
    );

    return correctType && correctDiet;
  });
}

function flattenMealIds(plan) {
  return Object.values(plan).flatMap((day) => {
    if (typeof day === "string") return [day];
    return mealTypes.map((type) => day?.[type.id]).filter(Boolean);
  });
}

function basketFor(plan, prices) {
  const quantities = {};

  flattenMealIds(plan).forEach((mealId) => {
    const meal = meals.find((item) => item.id === mealId);
    if (!meal) return;

    Object.entries(meal.ingredients).forEach(([productId, amount]) => {
      quantities[productId] = (quantities[productId] ?? 0) + amount;
    });
  });

  const items = Object.entries(quantities).map(([productId, amount]) => {
    const product = products[productId];
    const packs = Math.ceil(amount / product.pack);
    const price = prices[productId] ?? product.price;

    return {
      productId,
      name: product.name,
      amount,
      pack: product.pack,
      packs,
      price,
      total: packs * price,
    };
  });

  return {
    items,
    total: items.reduce((sum, item) => sum + item.total, 0),
  };
}

export default function App() {
  const [saved] = useState(readSaved);
  const [budget, setBudget] = useState(saved.budget);
  const [diet, setDiet] = useState("all");
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("dailyTasks")) || [];
    } catch {
      return [];
    }
  });

  const [taskName, setTaskName] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [taskTime, setTaskTime] = useState("");
  const [workoutOpen, setWorkoutOpen] = useState(false);

  const [selectedWorkout, setSelectedWorkout] = useState(() => {
    return localStorage.getItem("selectedWorkout") || "full-body";
  });

  useEffect(() => {
    localStorage.setItem("selectedWorkout", selectedWorkout);
  }, [selectedWorkout]);
  useEffect(() => {
    localStorage.setItem("dailyTasks", JSON.stringify(tasks));
  }, [tasks]);
  const [prices, setPrices] = useState(saved.prices);
  const [plan, setPlan] = useState(saved.plan);
  const [weekStart, setWeekStart] = useState(() => mondayOf(new Date()));
  const [suggestionMessage, setSuggestionMessage] = useState("");

  // Supabase Auth & cloud sync state
  const [session, setSession] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authNotice, setAuthNotice] = useState("");
  const [loadedUserId, setLoadedUserId] = useState(null);
  const [syncStatus, setSyncStatus] = useState("");
  const [syncError, setSyncError] = useState("");
  const skipNextSaveRef = useRef(false);

  // Open Prices search state
  const [priceQuery, setPriceQuery] = useState("");
  const [priceResults, setPriceResults] = useState([]);
  const [priceLoading, setPriceLoading] = useState(false);
  const [priceError, setPriceError] = useState("");
  const [priceSearched, setPriceSearched] = useState(false);
  const [targetProductId, setTargetProductId] = useState("oats");
  const [priceNotice, setPriceNotice] = useState("");
  const priceSearchRef = useRef(null);

  const userId = session?.user?.id ?? null;

  // Keep localStorage updated as a local fallback
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ budget, prices, plan }));
  }, [budget, prices, plan]);

  // Listen for Supabase Auth session changes
  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session ?? null);
      setAuthReady(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession ?? null);
      setAuthReady(true);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  // Load saved plan from Supabase user_plans when logged in
  useEffect(() => {
    if (!userId) {
      setLoadedUserId(null);
      setSyncStatus("");
      setSyncError("");
      return;
    }

    let cancelled = false;

    async function loadUserPlan() {
      setSyncStatus("loading");
      setSyncError("");

      const { data, error } = await supabase
        .from("user_plans")
        .select("budget, prices, plan")
        .eq("user_id", userId)
        .maybeSingle();

      if (cancelled) return;

      if (error) {
        setSyncStatus("error");
        setSyncError(error.message);
        return;
      }

      if (data) {
        skipNextSaveRef.current = true;
        setBudget(Number(data.budget ?? 100));
        setPrices(
          data.prices && typeof data.prices === "object" ? data.prices : {},
        );
        setPlan(normalizePlan(data.plan));
        setSyncStatus("saved");
      } else {
        // Brand-new account: allow auto-save to create the first row
        skipNextSaveRef.current = false;
      }

      setLoadedUserId(userId);
    }

    loadUserPlan();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  // Debounced auto-save to Supabase user_plans
  useEffect(() => {
    if (!userId || loadedUserId !== userId) return;

    if (skipNextSaveRef.current) {
      skipNextSaveRef.current = false;
      return;
    }

    setSyncStatus("saving");
    setSyncError("");

    const timer = setTimeout(async () => {
      const numericBudget = Number(budget);
      const { error } = await supabase.from("user_plans").upsert({
        user_id: userId,
        budget: Number.isFinite(numericBudget) ? numericBudget : 0,
        prices,
        plan,
        updated_at: new Date().toISOString(),
      });

      if (error) {
        setSyncStatus("error");
        setSyncError(error.message);
      } else {
        setSyncStatus("saved");
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [userId, loadedUserId, budget, prices, plan]);

  const days = useMemo(
    () =>
      weekdays.map((label, index) => {
        const date = new Date(weekStart);
        date.setDate(date.getDate() + index);
        return { label, date, key: dayKey(date) };
      }),
    [weekStart],
  );

  const weekPlan = useMemo(
    () =>
      Object.fromEntries(
        days
          .filter((day) => plan[day.key])
          .map((day) => [day.key, plan[day.key]]),
      ),
    [days, plan],
  );

  const basket = useMemo(() => basketFor(weekPlan, prices), [weekPlan, prices]);
  const plannedMealIds = flattenMealIds(weekPlan);
  const plannedMeals = plannedMealIds
    .map((id) => meals.find((meal) => meal.id === id))
    .filter(Boolean);
  const totalKcal = plannedMeals.reduce((sum, meal) => sum + meal.kcal, 0);

  async function handleSignIn(event) {
    event.preventDefault();
    setAuthError("");
    setAuthNotice("");

    if (!email.trim() || !password) {
      setAuthError("Syötä sähköposti ja salasana.");
      return;
    }

    setAuthBusy(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setAuthBusy(false);

    if (error) {
      setAuthError(error.message);
    } else {
      setPassword("");
    }
  }

  async function handleSignUp() {
    setAuthError("");
    setAuthNotice("");

    if (!email.trim() || password.length < 6) {
      setAuthError("Syötä sähköposti ja vähintään 6 merkin salasana.");
      return;
    }

    setAuthBusy(true);
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
    });
    setAuthBusy(false);

    if (error) {
      setAuthError(error.message);
      return;
    }

    setPassword("");
    if (!data.session) {
      setAuthNotice(
        "Tili luotu! Vahvista sähköpostisi tai poista Confirm email käytöstä Supabasessa.",
      );
    }
  }

  async function handleSignOut() {
    setAuthError("");
    setAuthNotice("");
    await supabase.auth.signOut();
  }

  async function searchOpenPrices(rawTerm) {
    const term = rawTerm.trim();
    setPriceNotice("");

    if (!term) {
      setPriceResults([]);
      setPriceSearched(false);
      setPriceError("");
      return;
    }

    setPriceLoading(true);
    setPriceError("");
    setPriceSearched(true);

    const { data, error } = await supabase
      .from("open_prices")
      .select("id, product_name, price, price_per, currency, date")
      .ilike("product_name", `%${term}%`)
      .order("date", { ascending: false })
      .limit(15);

    if (error) {
      setPriceError(error.message);
      setPriceResults([]);
    } else {
      setPriceResults(data ?? []);
    }

    setPriceLoading(false);
  }

  function handlePriceSearchSubmit(event) {
    event.preventDefault();
    searchOpenPrices(priceQuery);
  }

  function searchForProduct(productId, productName) {
    const cleanQuery = productName.split(",")[0].trim();
    setTargetProductId(productId);
    setPriceQuery(cleanQuery);
    searchOpenPrices(cleanQuery);
    priceSearchRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }

  function applyOpenPrice(row) {
    const parsed = Number(row.price);
    if (!Number.isFinite(parsed) || parsed < 0) return;

    updatePrice(targetProductId, parsed);
    setPriceNotice(
      `Päivitettiin tuotteen ${products[targetProductId].name} hinnaksi ${euro(parsed)} (${row.product_name}).`,
    );
  }

  function changeWeek(offset) {
    setWeekStart((current) => {
      const next = new Date(current);
      next.setDate(next.getDate() + offset * 7);
      return next;
    });
    setSuggestionMessage("");
  }

  function changeMeal(dateKey, type, mealId) {
    setPlan((current) => ({
      ...current,
      [dateKey]: {
        breakfast: current[dateKey]?.breakfast ?? "",
        lunch: current[dateKey]?.lunch ?? "",
        dinner: current[dateKey]?.dinner ?? "",
        [type]: mealId,
      },
    }));
    setSuggestionMessage("");
  }

  function addTask() {
    if (!taskName.trim() || !taskDate) {
      alert("Anna tehtävän nimi ja päivämäärä.");
      return;
    }

    setTasks((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        name: taskName.trim(),
        date: taskDate,
        time: taskTime,
        done: false,
      },
    ]);

    setTaskName("");
    setTaskDate("");
    setTaskTime("");
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  async function copyShoppingList() {
    const items = basket.items.map(
      (item) => `${item.name} - ${item.packs} kpl`,
    );

    const text = [
      "Viikon ostoslista",
      "",
      ...items,
      "",
      `Yhteensä: ${euro(basket.total)}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      alert("Ostoslista kopioitu!");
    } catch {
      alert("Ostoslistan kopiointi epäonnistui.");
    }
  }

  function clearWeek() {
    if (!window.confirm("Haluatko varmasti tyhjentää viikon ateriat?")) {
      return;
    }

    setPlan((current) => {
      const updatedPlan = { ...current };
      days.forEach((day) => delete updatedPlan[day.key]);
      return updatedPlan;
    });

    setSuggestionMessage("Viikon ateriat tyhjennetty.");
  }

  function suggestWeek() {
    const slots = days.flatMap((day) =>
      mealTypes.map((type) => ({ dateKey: day.key, type: type.id })),
    );

    let bestPlan = null;
    let bestCount = -1;
    const budgetLimit = Number(budget);

    for (let attempt = 0; attempt < 100; attempt += 1) {
      const candidatePlan = Object.fromEntries(
        days.map((day) => [day.key, { breakfast: "", lunch: "", dinner: "" }]),
      );

      for (const slot of shuffle(slots)) {
        const usedThatDay = Object.values(candidatePlan[slot.dateKey]).filter(
          Boolean,
        );
        const possibleMeals = shuffle(
          mealsForType(slot.type, diet).filter(
            (meal) => !usedThatDay.includes(meal.id),
          ),
        );

        const affordableMeals = possibleMeals.filter((meal) => {
          const testPlan = {
            ...candidatePlan,
            [slot.dateKey]: {
              ...candidatePlan[slot.dateKey],
              [slot.type]: meal.id,
            },
          };
          return basketFor(testPlan, prices).total <= budgetLimit;
        });

        if (affordableMeals.length > 0) {
          const chosen =
            affordableMeals[Math.floor(Math.random() * affordableMeals.length)];
          candidatePlan[slot.dateKey][slot.type] = chosen.id;
        }
      }

      const filledCount = flattenMealIds(candidatePlan).length;

      if (
        filledCount > bestCount ||
        (filledCount === bestCount && Math.random() < 0.15)
      ) {
        bestPlan = candidatePlan;
        bestCount = filledCount;
      }

      if (filledCount === slots.length) break;
    }

    setPlan((current) => {
      const otherWeeks = { ...current };
      days.forEach((day) => delete otherWeeks[day.key]);
      return { ...otherWeeks, ...bestPlan };
    });

    if (bestCount === slots.length) {
      setSuggestionMessage(
        "Kaikki 21 ateriaa arvottiin viikkobudjetin rajoissa.",
      );
    } else {
      setSuggestionMessage(
        `Budjetti riitti ${bestCount} / 21 ateriaan. Nosta budjettia, jos haluat täyttää kaikki ateriat.`,
      );
    }
  }

  function removeMeal(dateKey, type) {
    changeMeal(dateKey, type, "");
  }

  function updatePrice(productId, value) {
    const parsed = Number(value);
    if (Number.isFinite(parsed) && parsed >= 0) {
      setPrices((current) => ({ ...current, [productId]: parsed }));
    }
  }

  const syncLabel =
    syncStatus === "loading"
      ? "Ladataan pilvestä..."
      : syncStatus === "saving"
        ? "Tallennetaan..."
        : syncStatus === "saved"
          ? "Tallennettu pilveen"
          : syncStatus === "error"
            ? `Tallennusvirhe: ${syncError}`
            : "";

  return (
    <main className="app">
      <section className="account-bar" aria-label="Käyttäjätili">
        {!authReady ? (
          <span className="muted">Tarkistetaan kirjautumista...</span>
        ) : session ? (
          <div className="account-signed-in">
            <div>
              <strong>{session.user.email}</strong>
              {syncLabel && (
                <span
                  className={`sync-pill ${syncStatus === "error" ? "sync-error" : ""}`}
                >
                  {syncLabel}
                </span>
              )}
            </div>
            <button className="secondary" onClick={handleSignOut}>
              Kirjaudu ulos
            </button>
          </div>
        ) : (
          <form className="auth-form" onSubmit={handleSignIn}>
            <div className="auth-copy">
              <strong>Tallenna suunnitelma tilille</strong>
              <span className="muted">
                Kirjaudu tai luo tili synkronoidaksesi viikkosuunnitelman.
              </span>
            </div>
            <div className="auth-controls">
              <input
                type="email"
                placeholder="Sähköposti"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
              />
              <input
                type="password"
                placeholder="Salasana (väh. 6 merkkiä)"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
              />
              <button className="primary" type="submit" disabled={authBusy}>
                Kirjaudu
              </button>
              <button
                className="secondary"
                type="button"
                disabled={authBusy}
                onClick={handleSignUp}
              >
                Luo tili
              </button>
            </div>
          </form>
        )}

        {authError && (
          <p className="auth-feedback auth-error" role="alert">
            {authError}
          </p>
        )}
        {authNotice && (
          <p className="auth-feedback" role="status">
            {authNotice}
          </p>
        )}
      </section>

      <header className="top">
        <div>
          
          <h1 className="brand-heading">
  <img
    src={logo}
    alt="Viikkoraha"
    className="brand-logo"
  />
</h1>
          <p className="brand-slogan">
  Suunnittele viikkosi, hallitse arkeasi.
</p>
        </div>
      </header>

      <section className="weekly-budget">
        <h2>Viikkosuunnittelun asetukset</h2>

        <div className="planning-settings">
          <div className="planning-field">
            <label htmlFor="budget">Viikkobudjetti</label>

            <div className="budget-input">
              <input
                id="budget"
                type="number"
                min="0"
                step="1"
                value={budget}
                onChange={(event) => setBudget(Number(event.target.value))}
              />
              <strong>€</strong>
            </div>

            <p className="muted">
              Määritä viikon ruokaostoksiin käytettävä summa.
            </p>
          </div>

          <div className="planning-field">
            <label htmlFor="diet">Ruokavalio</label>

            <select
              id="diet"
              value={diet}
              onChange={(event) => setDiet(event.target.value)}
            >
              <option value="all">Normaali ruokavalio</option>
              <option value="vegetarian">Kasvisruokavalio</option>
              <option value="vegan">Vegaaninen</option>
              <option value="lactoseFree">Laktoositon</option>
              <option value="glutenFree">Gluteeniton</option>
            </select>

            <p className="muted">Valitse itsellesi sopiva ruokavalio.</p>
          </div>
        </div>
      </section>

      <section className="summary">
        <div className="summary-card">
          <span>Ostoskorin arvio</span>
          <strong>{euro(basket.total)}</strong>
        </div>
        <div className="summary-card">
          <span>Budjettia jäljellä</span>
          <strong className={basket.total > budget ? "over" : ""}>
            {euro(Number(budget) - basket.total)}
          </strong>
        </div>
        <div className="summary-card">
          <span>Suunniteltuja aterioita</span>
          <strong>{plannedMeals.length} / 21</strong>
        </div>
        <div className="summary-card">
          <span>Kalorit yhteensä</span>
          <strong>{totalKcal.toLocaleString("fi-FI")} kcal</strong>
        </div>
      </section>

      <section className="planner-heading">
        <div>
          <h2>Viikon ateriat</h2>
          <p className="muted">Jokainen ateria on yksi 300 g annos.</p>
        </div>

        <div className="actions">
          <button className="secondary" onClick={() => changeWeek(-1)}>
            ← Edellinen
          </button>
          <button
            className="secondary"
            onClick={() => {
              setWeekStart(mondayOf(new Date()));
              setSuggestionMessage("");
            }}
          >
            Tämä viikko
          </button>
          <button className="secondary" onClick={() => changeWeek(1)}>
            Seuraava →
          </button>
          <button className="primary" onClick={suggestWeek}>
            Arvo viikon ateriat
          </button>
          <button className="secondary" onClick={clearWeek}>
            Tyhjennä viikko
          </button>
        </div>
      </section>

      {suggestionMessage && (
        <p className="suggestion-message" role="status">
          {suggestionMessage}
        </p>
      )}

      <section className="calendar">
        {days.map((day) => {
          const dayPlan = plan[day.key] ?? {};
          const dailyCalories = mealTypes.reduce((total, type) => {
            const meal = meals.find((meal) => meal.id === dayPlan[type.id]);
            return total + (meal?.kcal ?? 0);
          }, 0);

          return (
            <article className="day" key={day.key}>
              <div className="day-title">
                <strong>{day.label}</strong>
                <span>
                  {day.date.toLocaleDateString("fi-FI", {
                    day: "numeric",
                    month: "numeric",
                  })}
                </span>
              </div>

              <div className="meal-slots">
                {mealTypes.map((type) => {
                  const selected = meals.find(
                    (meal) => meal.id === dayPlan[type.id],
                  );

                  return (
                    <div className="meal-slot" key={type.id}>
                      <label
                        className="slot-label"
                        htmlFor={`${day.key}-${type.id}`}
                      >
                        <span aria-hidden="true">{type.icon}</span>
                        {type.label}
                      </label>

                      {selected ? (
                        <div className="selected-meal">
                          <strong>{selected.name}</strong>

                          <div className="meal-info">
                            <span>{selected.kcal} kcal · 300 g</span>

                            <button
                              type="button"
                              className="text-button"
                              onClick={() => removeMeal(day.key, type.id)}
                            >
                              Poista
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="empty">Ei valittua ateriaa</p>
                      )}

                      <select
                        id={`${day.key}-${type.id}`}
                        aria-label={`${type.label}, ${day.label}`}
                        value={dayPlan[type.id] ?? ""}
                        onChange={(event) =>
                          changeMeal(day.key, type.id, event.target.value)
                        }
                      >
                        <option value="">Valitse ruoka</option>
                        {mealsForType(type.id, diet).map((meal) => (
                          <option key={meal.id} value={meal.id}>
                            {meal.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })}
              </div>
              <div className="daily-calories">
                <strong>Yhteensä: {dailyCalories} kcal</strong>
              </div>
            </article>
          );
        })}
      </section>

      <section className="shopping">
        <div className="shopping-heading">
          <div>
            <h2>Ostoslista</h2>
            <p className="muted">
              Määrät lasketaan viikon aterioista ja pakkaukset pyöristetään
              kokonaisiin pakkauksiin.
            </p>
          </div>

          <div className="shopping-summary">
            <strong className="basket-total">{euro(basket.total)}</strong>

            <button
              type="button"
              className="secondary"
              onClick={copyShoppingList}
              disabled={basket.items.length === 0}
            >
              Kopioi ostoslista
            </button>
          </div>
        </div>

        {basket.items.length === 0 ? (
          <p className="empty">
            Valitse tai arvo aterioita, niin ostoslista muodostuu.
          </p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Tuote</th>
                  <th>Tarve</th>
                  <th>Pakkaus</th>
                  <th>Pakkauksia</th>
                  <th>Arviohinta / pakkaus</th>
                  <th>Yhteensä</th>
                </tr>
              </thead>
              <tbody>
                {basket.items.map((item) => (
                  <tr key={item.productId}>
                    <td>{item.name}</td>
                    <td>{item.amount} g</td>
                    <td>{item.pack} g</td>
                    <td>{item.packs} kpl</td>
                    <td>
                      <div className="price-cell">
                        <label className="price-input">
                          <input
                            aria-label={`${item.name}: arviohinta pakkaukselle`}
                            type="number"
                            min="0"
                            step="0.01"
                            value={(
                              prices[item.productId] ??
                              products[item.productId].price
                            ).toFixed(2)}
                            onChange={(event) =>
                              updatePrice(item.productId, event.target.value)
                            }
                          />
                          €
                        </label>
                        <button
                          className="text-button"
                          type="button"
                          onClick={() =>
                            searchForProduct(item.productId, item.name)
                          }
                        >
                          Hae
                        </button>
                      </div>
                    </td>
                    <td>{euro(item.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="open-prices-box" ref={priceSearchRef}>
          <div className="open-prices-header">
            <div>
              <h3>Hae hintoja Open Prices -tietokannasta</h3>
              <p className="muted">
                Hae Suomessa kirjattuja tuotteita ja päivitä raaka-aineen hinta
                yhdellä klikkauksella.
              </p>
            </div>
          </div>

          <form className="open-prices-form" onSubmit={handlePriceSearchSubmit}>
            <input
              type="search"
              placeholder="Esim. vehnäjauho, banaani, lohifilee..."
              value={priceQuery}
              onChange={(event) => setPriceQuery(event.target.value)}
            />
            <select
              aria-label="Kohderaaka-aine"
              value={targetProductId}
              onChange={(event) => setTargetProductId(event.target.value)}
            >
              {Object.entries(products).map(([id, product]) => (
                <option key={id} value={id}>
                  Päivitä: {product.name}
                </option>
              ))}
            </select>
            <button className="primary" type="submit" disabled={priceLoading}>
              {priceLoading ? "Haetaan..." : "Hae hinnat"}
            </button>
          </form>

          {priceError && (
            <p className="auth-feedback auth-error" role="alert">
              Virhe haussa: {priceError}
            </p>
          )}
          {priceNotice && (
            <p className="auth-feedback" role="status">
              {priceNotice}
            </p>
          )}

          {priceResults.length > 0 ? (
            <ul className="open-prices-list">
              {priceResults.map((row) => (
                <li key={row.id} className="open-prices-item">
                  <div>
                    <strong>{row.product_name}</strong>
                    <span className="muted">
                      {euro(Number(row.price))}
                      {row.price_per ? ` / ${row.price_per}` : ""}
                      {row.date ? ` · ${row.date}` : ""}
                    </span>
                  </div>
                  <button
                    className="secondary"
                    type="button"
                    onClick={() => applyOpenPrice(row)}
                  >
                    Käytä hintaa
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            priceSearched &&
            !priceLoading &&
            !priceError && (
              <p className="empty">
                Hakusanalla &quot;{priceQuery}&quot; ei löytynyt tuotteita.
              </p>
            )
          )}
        </div>
      </section>

      <section className="task-section">
        <h2>Arjenhallinta – tehtävät ja menot</h2>

        <p className="muted">
          Suunnittele tulevat menosi ja pidä arkesi järjestyksessä.
        </p>

        <div className="task-form">
          <div className="task-field">
            <label htmlFor="task-name">Tehtävän nimi</label>
            <input
              id="task-name"
              type="text"
              placeholder="Esim. saliharjoittelu"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
            />
          </div>

          <div className="task-field">
            <label htmlFor="task-date">Päivämäärä</label>
            <input
              id="task-date"
              type="date"
              value={taskDate}
              onChange={(e) => setTaskDate(e.target.value)}
            />
          </div>

          <div className="task-field">
            <label htmlFor="task-time">Kellonaika</label>
            <input
              id="task-time"
              type="time"
              value={taskTime}
              onChange={(e) => setTaskTime(e.target.value)}
            />
          </div>

          <button type="button" className="primary" onClick={addTask}>
            + Lisää tehtävä
          </button>
        </div>

        <div className="task-list-heading">
          <h3>Tehtävät ja menot</h3>
          <span className="muted">{tasks.length} tehtävää</span>
        </div>

        {tasks.length === 0 && (
          <p className="task-empty">Ei vielä lisättyjä tehtäviä.</p>
        )}

        <div className="task-list">
          {[...tasks]
            .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
            .map((task) => (
              <div
                key={task.id}
                className={`task-item ${task.done ? "task-done" : ""}`}
              >
                <input
                  type="checkbox"
                  aria-label={`Merkitse ${task.name} suoritetuksi`}
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                />

                <div className="task-details">
                  <strong className="task-name">{task.name}</strong>

                  <span className="task-datetime">
                    {task.date.split("-").reverse().join(".")}
                    {task.time && ` klo ${task.time}`}
                  </span>

                  {task.done && <span className="task-status">Suoritettu</span>}
                </div>

                <button
                  type="button"
                  className="secondary task-delete"
                  onClick={() => deleteTask(task.id)}
                >
                  Poista
                </button>
              </div>
            ))}
        </div>
      </section>

      <section className="workout-section">
        <button
          type="button"
          className="workout-toggle"
          aria-expanded={workoutOpen}
          onClick={() => setWorkoutOpen((current) => !current)}
        >
          <span>Saliohjelmat</span>
          <span>{workoutOpen ? "▲" : "▼"}</span>
        </button>

        {workoutOpen && (
          <div className="workout-content">
            <p className="muted">Valitse omaan viikkoosi sopiva saliohjelma.</p>

            <label htmlFor="workout-select">Valitse saliohjelma</label>

            <select
              id="workout-select"
              value={selectedWorkout}
              onChange={(event) => setSelectedWorkout(event.target.value)}
            >
              {workoutPrograms.map((program) => (
                <option key={program.id} value={program.id}>
                  {program.name}
                </option>
              ))}
            </select>

            <div className="workout-days">
              {workoutPrograms
                .find((program) => program.id === selectedWorkout)
                ?.days.map((day) => (
                  <div className="workout-day" key={day.name}>
                    <h3>{day.name}</h3>

                    <ul>
                      {day.exercises.map((exercise) => (
                        <li key={exercise}>{exercise}</li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>

            <p className="muted">
              Muista lämmitellä ennen harjoittelua ja valitse omaan kuntotasoosi
              sopivat painot.
            </p>
          </div>
        )}
      </section>
      <p className="disclaimer">
        Hinnat ja ainesosamäärät ovat muokattavia demoarvioita, eivät
        vahvistettuja kauppahintoja tai tarkkoja reseptejä. Kalorimäärät ovat
        aiemmasta Fineli-listasta kerrottuina 300 grammalle. Todelliset hinnat
        ja annoskoostumukset voivat poiketa.
      </p>
    </main>
  );
}
