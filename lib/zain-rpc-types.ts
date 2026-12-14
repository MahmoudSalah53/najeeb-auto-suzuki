/**
 * LiveKit RPC contract types between Zain (agent participant) and the Najeeb Auto Suzuki website widget.
 * Schema: https://suzukinajeebauto.com/schemas/zain-rpc.json (x-version: 1)
 */

export const ZAIN_RPC_VERSION = 1 as const;

export const ZAIN_RPC_METHODS = {
  NAVIGATE: "najeeb.navigate",
  PAGE_CHANGED: "najeeb.page_changed",
} as const;

export type ZainCarId =
  | "dzire"
  | "swift"
  | "baleno"
  | "ciaz"
  | "fronx"
  | "ertiga"
  | "grand-vitara"
  | "across"
  | "jimny"
  | "jimny-5-doors"
  | "carry"
  | "eeco";

export type ZainPageId =
  | "home"
  | "vehicles"
  | "offers"
  | "our_locations"
  | "about_us"
  | "spare_parts"
  | "book_test_drive"
  | "get_quote"
  | "loan_calculator"
  | "maintenance_calculator"
  | "book_service_appointment"
  | "fleet_sales_inquiry"
  | "warranty"
  | "roadside_assistance"
  | "suzuki_accessories"
  | "faqs"
  | "contact_us";

export type ZainNavigateAction = "navigate" | "open_360";
export type ZainNavigateKind = "page" | "car" | "offer" | "view_360" | "map";
export type ZainLang = "ar" | "en";

export interface NajeebNavigateRequest {
  v: 1;
  action: ZainNavigateAction;
  kind: ZainNavigateKind;
  route: string;
  url: string;
  new_tab: boolean;
  car_id: ZainCarId | null;
  page: ZainPageId | null;
  title: string;
  lang: ZainLang;
}

export interface NajeebNavigateResponse {
  ok: boolean;
  error?: string;
}

export interface NajeebPageChangedRequest {
  route: string;
  title?: string;
}

export interface NajeebPageChangedResponse {
  ok: boolean;
  error?: string;
}

export const ZAIN_PAGE_ROUTES: Record<ZainPageId, string> = {
  home: "/",
  vehicles: "/vehicles",
  offers: "/offers",
  our_locations: "/our-locations",
  about_us: "/about-us",
  spare_parts: "/spare-parts",
  book_test_drive: "/book-test-drive",
  get_quote: "/get-quote",
  loan_calculator: "/loan-calculator",
  maintenance_calculator: "/maintenance-calculator",
  book_service_appointment: "/book-service-appointment",
  fleet_sales_inquiry: "/fleet-sales-inquiry",
  warranty: "/warranty",
  roadside_assistance: "/road-side-assistance",
  suzuki_accessories: "/suzuki-accessories",
  faqs: "/faqs",
  contact_us: "/contact-us",
};
