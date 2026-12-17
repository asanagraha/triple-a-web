# Services (store in src/data; every page shows related services)
| Slug | Name | Scope | Related |
|---|---|---|---|
| company-setup-closure | Company Setup & Closure | Local PT setup, deed amendments, closure/liquidation | business-legality, legal-assistance |
| pt-pma-package | PT PMA All-in-One | Notary deed, Ministry of Law approval, NPWP, NIB/OSS | immigration, business address |
| business-legality | Business Licensing & Compliance | Operating and sector licences, certification, renewals | company-setup-closure, pt-pma-package, tax-advisory |
| tax-advisory | Tax Advisory & Compliance | Corporate tax (PT/PT PMA), central taxes (PPh/PPN), regional hospitality & F&B taxes (PBJT hotel/restaurant), tax review | corporate-reporting, pt-pma-package, business-legality |
| corporate-reporting | Corporate Reporting Management | Bookkeeping, financial statements, monthly/annual tax filings (SPT), OSS LKPM investment reports, compliance calendar | tax-advisory, pt-pma-package, company-setup-closure |
| immigration | Immigration | Business visa, KITAS, KITAP, status conversion, compliance | pt-pma-package |
| legal-assistance | Legal Assistance | Contract drafting/review, corporate retainer, regulatory advice | all |
| dispute-resolution | Problem Resolution | Business disputes, mediation, licence/immigration issues, risk mitigation; fast-track | legal-assistance |

Prices: round Indonesian Rupiah (IDR) "starting from" market estimates, formatted via `formatPrice()` in `src/lib/format.ts`, all stored in `src/data/services.ts`.
Do not promise processing times or outcomes; label durations as estimates.
