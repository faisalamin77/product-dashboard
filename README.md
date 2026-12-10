# ProductHub — Angular 22 Product Dashboard

A modern, responsive product dashboard built with Angular 22 and Tailwind CSS. ProductHub is an independent portfolio and experimentation project exploring maintainable frontend architecture, reactive state management and reusable UI infrastructure using modern Angular APIs.

The emphasis is on separation of concerns, pragmatic architectural decisions, testability and developer experience rather than feature count alone.

## Live Demo

The application is deployed on Vercel and is
available to explore online.

[View Live Application](https://product-dashboard-kappa-vert.vercel.app/products)

## Features

- Product catalogue powered by the DummyJSON REST API.
- Debounced product search, category filtering and sorting.
- Server-side pagination with configurable page size and compact page navigation.
- Reactive dashboard summary cards.
- Responsive grid and list views.
- Product details dialog opened directly from product cards.
- Reusable, service-driven modal infrastructure.
- Loading-aware refresh controls.
- Unit tests using Vitest.

## Technology stack

| Technology | Purpose |
| --- | --- |
| Angular 22 | Application framework |
| TypeScript | Type-safe application development |
| Angular Signals | Reactive state and derived values |
| `httpResource()` | Reactive HTTP data fetching |
| RxJS | Search debouncing and reactive interoperability |
| Tailwind CSS | Responsive styling |
| Vitest | Unit testing |
| DummyJSON | Product catalogue REST API |

## Getting started

### Prerequisites

- Node.js compatible with Angular 22.
- npm.

### Installation

```bash
git clone https://github.com/faisalamin77/angular22-product-dashboard.git
cd angular22-product-dashboard
npm ci
```

### Development server

```bash
npx ng serve
```

Open [http://localhost:4200](http://localhost:4200) in your browser.

### Unit tests

```bash
npx ng test --watch=false
```

All current unit tests are passing as of the latest development update. This is a reported local test result, not a claim of complete test coverage.

### Production build

```bash
npx ng build --configuration production
```

The generated build is available under `dist/`. Production build verification is part of the release-readiness checklist.

## Application architecture

The application follows a feature-oriented structure, with shared UI infrastructure separated from product-specific behaviour.

```text
src/app/
├── core/
│   └── layout/
├── features/
│   └── products/
│       ├── components/
│       └── models/
└── shared/
    └── ui/
        ├── modal/
        ├── pagination/
        ├── refresh-button/
        ├── summary-card/
        └── view-toggle/
```

This is a simplified view of the architectural boundaries rather than an exhaustive file listing.

### Presenter pattern

Feature-specific presenters separate presentation logic from component templates and expose reactive state and user actions to the view. Presenters are scoped to their owning components where appropriate.

Generic UI components use explicit signal inputs and outputs instead of depending on product-specific services. The Presenter pattern is applied selectively, avoiding unnecessary abstraction for simple components.

### Reactive state and API integration

The product API service manages catalogue requests and query state using Angular Signals and `httpResource()`. Computed signals represent derived state, while RxJS interoperability provides debounced search behaviour.

Pagination, sorting and filtering are coordinated through the API service. This keeps HTTP request construction separate from the UI and avoids introducing a global state management library where local and feature-level state are sufficient.

### Service-driven modal architecture

The reusable modal infrastructure allows feature components to open dialogs programmatically without declaring each dialog in a parent template.

```typescript
this.modalService.open(ProductDetailModal, product, {
  size: 'lg',
  ariaLabel: 'Product details',
});
```

The modal architecture includes:

- Dynamic component creation and per-dialog dependency injection.
- Injection tokens for modal data and configuration.
- A `ModalRef` abstraction for closing dialogs and returning results.
- Composable header, body and footer components using content projection.
- Native HTML dialog behaviour with configurable Escape and backdrop dismissal.
- Explicit management of dynamically created views, host elements and injectors.

This implementation is an exploration of Angular's dynamic rendering and dependency injection capabilities. For a larger production application, Angular CDK Dialog would also be evaluated against accessibility, maintenance and feature requirements.

### Reusable UI components

Shared components such as pagination, summary cards, refresh buttons and view toggles are designed to remain independent of product-domain logic. Product cards and product details remain within the product feature.

## Testing approach

The project uses Vitest and Angular TestBed to verify application behaviour. Existing tests cover product API requests, search debouncing, filtering, sorting, pagination, application shell behaviour and modal component dependencies.

Additional lifecycle, interaction and accessibility tests are planned. The objective is to test observable behaviour and architectural boundaries rather than implementation details alone.

## Known limitations and trade-offs

- DummyJSON exposes separate search and category endpoints. The current implementation prioritises search when both a search term and category are selected; combined filtering is an area for improvement.
- Average price and rating summary cards describe the currently loaded page, rather than the entire catalogue.
- DummyJSON simulates write operations without permanently persisting changes. Future CRUD functionality will need an explicit client-side state strategy or a persistent backend.
- The custom modal infrastructure requires further lifecycle and accessibility verification, including keyboard navigation, focus restoration and repeated open/close behaviour.

## Roadmap and areas of exploration

ProductHub is actively evolving. The following items are planned or under consideration, rather than implemented features.

### Product management

- [ ] Product image gallery within the details dialog.
- [ ] Explore Angular Signal Forms for reactive, type-safe form state and validation.
- [ ] Build a reusable product form for create and edit workflows.
- [ ] Add, edit and delete products using the existing modal infrastructure.
- [ ] Explore optimistic updates, rollback and synchronisation after HTTP mutations.

### User experience

- [ ] Reusable toast notification service.
- [ ] Consistent loading skeletons, error states, retry actions and empty states.
- [ ] Improve combined search and category filtering.
- [ ] Review keyboard navigation, focus management and responsive layouts.

### Angular and engineering exploration

- [ ] Evaluate Signal Forms validation, submission and reusable field components.
- [ ] Explore `@defer` for suitable non-critical UI and measure its impact.
- [ ] Evaluate HTTP interceptors for cross-cutting concerns where justified.
- [ ] Expand modal lifecycle, form and CRUD test coverage.
- [ ] Explore end-to-end testing and continuous integration for tests and production builds.
- [ ] Verify the production build and deploy a live demonstration.

## API

The product catalogue uses [DummyJSON](https://dummyjson.com/docs/products), a public API for prototyping and development.

## Author

**Faisal Amin**

[GitHub — faisalamin77](https://github.com/faisalamin77)

This project is an independent portfolio initiative demonstrating my approach to modern Angular development, frontend architecture and continuous technical exploration.

![grid-view.png](img.png)
![list-view.png](img_1.png)
![product-detail.png](img_2.png)
