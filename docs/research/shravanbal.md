# Shravanbal Seva State Pension Scheme — research findings

Checked on 2026-12-31 for [issue #31](https://github.com/sattiku/haqdaar/issues/31).

Maharashtra funds the whole pension for eligible older people outside the Below Poverty Line (BPL) list. For those on the list it tops up the central old-age pension. [Both routes total ₹1,500 a month][rates]. The state gives two different answers for a family earning exactly ₹21,000 a year, even within the same order.

## Sources fetched

All the official sources below opened on 2026-12-31. Page numbers refer to the PDF pages.

- Maharashtra Social Justice and Special Assistance Department, [Shravanbal in English][state] and [Marathi][state-mr], and [Indira Gandhi National Old Age Pension Scheme (IGNOAPS)][central].
- [Pune district][pune] links to the state's [20 August 2019 order][order] (especially Appendix 2), [5 July 2023 increase][increase] and [Shravanbal application form][form]. The 2023 order replaces the older payment amounts, including those for widows.
- [Thane][thane], [Amravati][amravati] and [Latur][latur] district scheme pages. [Chandrapur district][chandra] also hosts the [22 June 2023 order on income certificates][renewal].
- [Nagaland's Social Welfare Department][national] for the national IGNOAPS age only.

## Verified values

### Who pays the pension?

The [2023 order, p. 4, rows 2–4][rates] gives the following monthly amounts per eligible person. The [state IGNOAPS page][central] names Shravanbal as the state share.

| Route in Maharashtra | Central IGNOAPS | State Shravanbal | Total |
| --- | ---: | ---: | ---: |
| Outside the BPL list, meets the income test, age 65 or older | ₹0 | ₹1,500 | ₹1,500 |
| On the BPL list, age 65–79 | ₹200 | ₹1,300 | ₹1,500 |
| On the BPL list, age 80 or older | ₹500 | ₹1,000 | ₹1,500 |

[Thane][thane] puts only the first route under Shravanbal and lists people on the BPL list under IGNOAPS. [Appendix 2, row 4][criteria] describes both routes. [Latur][latur] also names the state share for people on the list. At 80 the split changes and the total stays the same. Adding the central pension to ₹1,500 would count it twice.

### Who qualifies?

| Item | What the sources establish |
| --- | --- |
| Age | **65 counts.** [Appendix 2, row 2][criteria], the [department][state] and [Thane][thane] include 65. [Amravati, section 2][amravati] says “Above 65 years.” |
| Residence | At least **15 years in Maharashtra**, directly in [Appendix 2, row 1][criteria]. [Fields 4–5][form] ask how long the applicant has lived in Maharashtra and how many people are in the family. |
| Two ways to qualify | [Appendix 2, row 3][criteria] accepts a family on the rural or urban BPL list **or** one meeting the annual family income limit. [Field 6][form] asks for the family's total annual income from all sources or its BPL list number. |
| Income unit | [Page 8, paragraph 6][family] says “वार्षिक कौटुंबिक उत्पन्न” (annual family income). [Appendix 10][certificate] includes land, housing, other property, employment and business. [Page 8, paragraph 3][family] counts eligible people in the same family separately for payment. |
| Disability | [Page 8, paragraph 6][family] and [Appendix 2, row 3][criteria] give a **₹50,000** annual family limit for beneficiaries with disabilities and **₹21,000** for others. Row 4(अ) describes payment outside the BPL list using only ₹21,000. See the open questions below. |

### Does exactly ₹21,000 count?

- **Less than.** [Page 4, section 2][strict] says “रु २१०००/- पेक्षा कमी”. The department says [“less than ₹21,000”][state] in English and uses [“पेक्षा कमी”][state-mr] in Marathi. [Thane][thane] agrees under Shravanbal.
- **Up to.** The same order's [Appendix 2, rows 3 and 4(अ)][criteria] uses “पर्यंत”. So does the [application checklist, p. 3, item 5][checklist]. [Amravati, section 2][amravati] refers to the annual family income criteria in section 1, which says “up to ₹21,000”.

For the ordinary income route both readings include ₹20,999 and exclude ₹21,001. They disagree at **₹21,000**. Those examples say nothing about eligibility through the BPL list or the separate disability limit.

## How to apply

The [department][state] lists the Collector's Office, the Sanjay Gandhi Niradhar Anudan Yojana branch at the Tehsildar's Office and the Talathi Office. [Appendix 2, rows 5–7][proof] and the [form checklist][checklist] give examples of what to take.

- **Age** — a birth register extract, school leaving certificate or age certificate from a government medical officer as described in row 5.
- **Income or BPL status** — an income certificate from the Tehsildar or Sub-Divisional Officer, or an attested extract from the BPL list.
- **Residence** — a certificate from the Gram Sevak, Talathi, Mandal Inspector or a court.

For existing beneficiaries, the [22 June 2023 order][renewal] changes the [annual income certificate requirement on p. 41][annual] to once every five years for people aged 50 and above. This covers Shravanbal renewals. Applicants still need [proof when they first apply][checklist].

## Could NOT verify

- Which wording the office applies at exactly ₹21,000, or precisely whose income to include when family members live apart.
- Which disability test applies to the ₹50,000 limit and how row 4(अ) works above ₹21,000. [Thane][thane] mentions ₹2,500 from October 2025 under other disability benefits. Its Shravanbal entry still says ₹1,500. I could not confirm a higher Shravanbal payment.
- How Maharashtra handles a central pension application at ages 60–64. The [national scheme overview][national] starts at 60. The [Maharashtra page][central] describes the combined benefit from 65. The [central FAQ][faq] and [guidelines][guidelines] both returned HTTP 503 on 2026-12-31.

## How this is encoded

No rule is registered. The [questionnaire](../../lib/answers.ts) asks for monthly household income. Multiplying one month by twelve could misstate a family’s annual income if earnings vary. A future rule should explain the residence and BPL checks in `commonRejections`. A ration card alone cannot confirm list membership, and people outside the list can still qualify.

[Row 8][proof] excludes regular monthly financial help under another government scheme, and [field 9][declaration] asks applicants to declare that they receive no such help. A blanket rejection based on `alreadyReceivesGovernmentPension` could exclude the very people receiving the [specified IGNOAPS share][central]. Keep the [central rule](../../lib/rules/ignoaps.ts) separate.

[state]: https://sjsa.maharashtra.gov.in/en/scheme/shravan-bal-rajya-nivruttivetan-yojana/
[state-mr]: https://sjsa.maharashtra.gov.in/scheme/%e0%a4%b6%e0%a5%8d%e0%a4%b0%e0%a4%be%e0%a4%b5%e0%a4%a3%e0%a4%ac%e0%a4%be%e0%a4%b3-%e0%a4%b8%e0%a5%87%e0%a4%b5%e0%a4%be-%e0%a4%b0%e0%a4%be%e0%a4%9c%e0%a5%8d%e0%a4%af-%e0%a4%a8%e0%a4%bf%e0%a4%b5/
[central]: https://sjsa.maharashtra.gov.in/en/scheme/indira-gandhi-national-old-age-pension-scheme/
[pune]: https://pune.gov.in/?p=32310
[order]: https://cdn.s3waas.gov.in/s3ffeabd223de0d4eacb9a3e6e53e5448d/uploads/2025/03/2025032087.pdf
[increase]: https://cdn.s3waas.gov.in/s3ffeabd223de0d4eacb9a3e6e53e5448d/uploads/2025/03/2025032045.pdf
[form]: https://cdn.s3waas.gov.in/s3ffeabd223de0d4eacb9a3e6e53e5448d/uploads/2025/03/2025032036.pdf
[thane]: https://thane.nic.in/en/sanjay-ghandhi-niradhar-yojana/
[amravati]: https://amravati.gov.in/en/scheme/sanjay-gandhi-niradhar-yojana/
[latur]: https://latur.gov.in/संगांयो/
[chandra]: https://chanda.nic.in/संजय-गांधी-शाखा/
[renewal]: https://cdn.s3waas.gov.in/s3fc221309746013ac554571fbd180e1c8/uploads/2025/03/2025030514.pdf
[national]: https://dsw.nagaland.gov.in/about-the-national-social-assistance-programme-nsap/
[rates]: https://cdn.s3waas.gov.in/s3ffeabd223de0d4eacb9a3e6e53e5448d/uploads/2025/03/2025032045.pdf#page=4
[criteria]: https://cdn.s3waas.gov.in/s3ffeabd223de0d4eacb9a3e6e53e5448d/uploads/2025/03/2025032087.pdf#page=32
[family]: https://cdn.s3waas.gov.in/s3ffeabd223de0d4eacb9a3e6e53e5448d/uploads/2025/03/2025032087.pdf#page=8
[certificate]: https://cdn.s3waas.gov.in/s3ffeabd223de0d4eacb9a3e6e53e5448d/uploads/2025/03/2025032087.pdf#page=47
[strict]: https://cdn.s3waas.gov.in/s3ffeabd223de0d4eacb9a3e6e53e5448d/uploads/2025/03/2025032087.pdf#page=4
[checklist]: https://cdn.s3waas.gov.in/s3ffeabd223de0d4eacb9a3e6e53e5448d/uploads/2025/03/2025032036.pdf#page=3
[proof]: https://cdn.s3waas.gov.in/s3ffeabd223de0d4eacb9a3e6e53e5448d/uploads/2025/03/2025032087.pdf#page=33
[annual]: https://cdn.s3waas.gov.in/s3ffeabd223de0d4eacb9a3e6e53e5448d/uploads/2025/03/2025032087.pdf#page=41
[faq]: https://nsap.dord.gov.in/circular.do?method=faq
[guidelines]: https://nsap.dord.gov.in/Guidelines/nsap_guidelines_oct2014.pdf
[declaration]: https://cdn.s3waas.gov.in/s3ffeabd223de0d4eacb9a3e6e53e5448d/uploads/2025/03/2025032036.pdf#page=2
