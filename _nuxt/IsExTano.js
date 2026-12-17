import{t as e}from"./BcyVRXNN.js";import{A as t,U as n,ct as r,x as i}from"./b6FgBdSs.js";var a=`# Hora Data Processing Agreement

Version 1.0 · Effective date: \\[EFFECTIVE DATE\\]

This Data Processing Agreement ("DPA") is part of the Hora Terms of Service between \\[LEGAL ENTITY\\], \\[POSTAL ADDRESS\\] ("Hora") and the business that holds a Hora account ("Business"). The Business accepts it by checking "I agree to the Terms of Service and the Data Processing Agreement" at sign-up or at a later prompt. Hora records the version, date and time, and the user who accepted.

## 1. Roles

- The Business is the **controller** of the personal data it and its customers put into Hora: it decides why and how that data is used.
- Hora is the **processor**, and a **service provider** under the California Consumer Privacy Act (CCPA) and similar state laws: it processes that data only to provide Hora to the Business.
- Hora is a controller only for its own data about Business account users (sign-in, support, billing) and for the security of the service.

## 2. Instructions

Hora processes Business personal data only on the Business's documented instructions. The Terms, this DPA, the Business's settings and its use of Hora's features are those instructions. Hora will tell the Business if it believes an instruction breaks the law, and may decline to follow it.

## 3. Service provider commitments

Hora will not:

- sell or share Business personal data (as "sell" and "share" are defined in the CCPA);
- retain, use or disclose it for any purpose other than providing Hora to the Business, or outside the direct business relationship with the Business, except as the law allows;
- combine it with personal data Hora receives from other sources, except as the law allows for service providers.

Hora will comply with the CCPA as it applies to service providers, notify the Business if it can no longer do so, and let the Business take reasonable steps to stop unauthorized use. Hora certifies that it understands these restrictions.

## 4. Confidentiality and access

Only authorized Hora team members access Business personal data, only as needed for their role, under a duty of confidentiality. Access uses individual accounts with multi-factor sign-in and is logged. Some team members work outside the United States, including in Ukraine.

## 5. Security

Hora maintains the measures in Annex 2 and may improve them, without reducing the overall level of protection.

## 6. Subprocessors

The Business authorizes Hora to use the subprocessors in Annex 3. Hora binds each subprocessor by written terms that protect the data at least as much as this DPA, and remains responsible for them. Hora will give at least 15 days' notice by e-mail or in the app before adding or replacing a subprocessor. If the Business objects on reasonable data-protection grounds and the parties cannot resolve it, the Business may close its account.

## 7. Location and transfers

Hora hosts Business personal data in the United States (Google Cloud, region us-central1, Iowa). Authorized team members may access it from other countries, including Ukraine, under section 4 and Annex 2. Hora will put in place any additional transfer safeguards the law requires.

## 8. Help with requests from people

If Hora receives a request from a customer or staff member about Business personal data (access, correction, deletion, copy), Hora will forward it to the Business within one business day and will not answer it on the Business's behalf unless instructed. Hora will help the Business respond using Hora's features or, where needed, manual help, including exports in CSV or JSON. The Business is responsible for verifying identity and answering within the legal deadline.

## 9. Security incidents

Hora will notify the Business without undue delay, and no later than 72 hours after confirming a security incident affecting Business personal data. The notice will describe what is known (nature, data and people affected, likely consequences, steps taken) and Hora will update it as it learns more. Hora will help the Business meet its own notification duties.

## 10. Retention and deletion

- **Default periods:** bookings up to 24 months after the visit; customer records without upcoming bookings up to 24 months after the last interaction. The Business may instruct Hora to delete data sooner (see "On instruction" below). Hora reviews data monthly and deletes what has reached the end of its period, unless the law requires it to be kept. Until deletion is fully automatic, it depends on this manual review and Hora does not promise deletion on an exact calendar date.
- **On instruction:** On a documented deletion instruction, Hora will delete the relevant data from its active systems unless retention is required by law. Hora-controlled backups expire within 35 days under their normal rotation. Hora will restrict use of remaining backup data to recovery and reapply outstanding deletions before normal processing resumes. For covered cloud resources, Hora will issue the applicable deletion instruction to Google. Google's timelines run under section 6 of its Cloud Data Processing Addendum. On termination of Google's agreement, a recovery period of up to 30 days may precede its deletion period of up to 180 days, subject to applicable law.
- **On account closure:** the Business has 30 days to export its data or reopen the account. After that Hora deletes the Business personal data as above; by accepting this DPA the Business gives that instruction in advance.

## 11. Information and audits

On written request, no more than once a year (or after a security incident), Hora will answer reasonable questions and provide information needed to show that it complies with this DPA. Any audit beyond that is agreed in advance, at the Business's cost, and subject to confidentiality.

## 12. The Business's obligations

The Business will: have a lawful basis and give the notices required to collect and use its customers' and staff's personal data in Hora; obtain any consents it needs, including for texts; keep its instructions lawful; not put health information, payment card numbers, government ID numbers or similar sensitive data into Hora; and use the non-medical pilot only for non-medical services.

## 13. Term, liability and precedence

This DPA lasts as long as Hora processes Business personal data. Liability under this DPA is subject to the limits in the Terms. If this DPA conflicts with the Terms on personal data, this DPA wins.

## Annex 1 — Details of processing

| Item             | Details                                                                                                                                                                                                                                                                                                                                  |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| People concerned | The Business's customers (and people they book for); the Business's owners, admins and staff                                                                                                                                                                                                                                             |
| Personal data    | Name, phone, e-mail; booking details (service, staff, date, time, place, price, notes); service address and access notes; preferred contact apps; text-message consent records and "asked to stop texts" / "do not contact" status; staff profiles and schedules; Google Calendar event data for connected staff; technical and log data |
| Sensitive data   | None intended. Health information is not allowed in the pilot                                                                                                                                                                                                                                                                            |
| Purpose          | Providing Hora to the Business: booking pages, bookings, schedules, customer records, messages and reminders, calendar sync, support and security                                                                                                                                                                                        |
| Duration         | For the term of the Terms, then deletion under section 10                                                                                                                                                                                                                                                                                |

## Annex 2 — Security measures

- Encryption in transit (TLS) and Google Cloud encryption at rest.
- Each Business's data separated by tenant; every non-public request checked against the Business's access rules.
- Roles for Business users (owner, admin, manager, staff).
- Hora team: individual accounts, multi-factor sign-in, least-privilege access, access logs.
- Google access tokens stored encrypted; deleted on disconnect.
- Backups on a rolling schedule of up to 35 days, with restricted access.
- A named person responsible for data requests and incidents, with a deputy.

## Annex 3 — Subprocessors

| Subprocessor                                 | Purpose                                                                          | Location                    |
| -------------------------------------------- | -------------------------------------------------------------------------------- | --------------------------- |
| Google Cloud (Google LLC)                    | Hosting, databases, storage, backups                                             | United States (us-central1) |
| Google Firebase Authentication (Google LLC)  | Sign-in for Business users                                                       | United States               |
| Brevo (Sendinblue SAS)                       | Delivery of booking e-mails                                                      | European Union (France)     |
| Google Calendar and Google Meet (Google LLC) | Calendar sync and meeting links, only for staff who connect their Google account | United States               |
`,o=t({__name:`dpa`,setup(t){return(t,o)=>{let s=e;return n(),i(s,{source:r(a)},null,8,[`source`])}}});export{o as default};