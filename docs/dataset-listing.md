# Listing the results as a dataset (Zenodo, Hugging Face, Kaggle)

A checklist for the founder: each step needs an account and a choice only the founder can make.
Nothing here is automated, and no account has been created.

## What gets listed

`results.csv`: one row per published model, its headline and plausible range at the default values
(years of healthy life per $1,000 where the model converts). `resultsCsv()` in `src/lib/open-data.ts`
writes it; the site serves it at <https://charityevals.org/data/results.csv>, and `npm run build` puts the
same file at `dist/data/results.csv`.

Every row has a `licence` column (`licenceOf` in `src/lib/licence.ts`). On 18 December 2026 the live file
had 738 rows:

| Licence | Rows | On a CC BY 4.0 listing |
| :- | -: | :- |
| CC BY 4.0 (charityevals' own models; evaluators who publish under it, e.g. AIM's Zenodo reports) | 389 | yes |
| CC BY-NC-SA 3.0 US (GiveWell) | 257 | no: non-commercial, share-alike |
| AIM's terms of use, CC BY-NC 4.0 and other non-commercial terms | 51 | no |
| All rights reserved or no licence (ACE, HLI, SoGive) | 41 | no |

Each platform below takes one licence per dataset, and Zenodo, Hugging Face and Kaggle are all used
commercially, so list **only the CC BY 4.0 rows**. Make that file with:

```bash
python3 scripts/results-cc-by.py                     # live file -> results-cc-by-4.0.csv
python3 scripts/results-cc-by.py dist/data/results.csv results-cc-by-4.0.csv   # after npm run build
```

It prints how many rows it kept and the licences it dropped. Say in every listing's description that the
other models (GiveWell's and others') are on the site under their own terms, with the link.

Credit line for every listing: "charityevals (charityevals.org)", CC BY 4.0, as the README asks.

## Zenodo (DOI)

`CITATION.cff` at the repository root gives the title, authors ("charityevals contributors"), abstract,
keywords and licences; GitHub's "Cite this repository" button and Zenodo both read it.

- [ ] Decide what the DOI is for. Zenodo's GitHub integration archives the **whole repository** at each
      release, and that includes models rebuilt from evaluators under non-commercial or all-rights-reserved
      terms. One record has one licence field. Two options:
  - **Dataset record (recommended for citing results)**: New upload on zenodo.org, resource type
    Dataset, upload `results-cc-by-4.0.csv`, licence CC BY 4.0, creators "charityevals contributors",
    related identifier "is supplement to" https://charityevals.org. New versions go on the same record
    (New version), so the concept DOI stays the same.
  - **Software record via GitHub releases**: log in to Zenodo with GitHub, Settings › GitHub, switch the
    repository on, then publish a GitHub release (a tag such as `v2026.12`): Zenodo archives it and mints
    a DOI per release plus one concept DOI. Set the record's licence to the code's (MIT) and say in the
    description that models and data carry the licences named in each file. Do this after any move of the
    repository to a GitHub organisation: the integration is tied to the repository.
- [ ] Add the DOI badge to README.md and a `doi:` line (the concept DOI) to CITATION.cff.

## Hugging Face

- [ ] Choose the namespace (an organisation such as `charityevals`, if free, rather than a personal one).
- [ ] Create a dataset repository and upload the filtered file and a dataset card:

```bash
pip install -U huggingface_hub
hf auth login
hf upload <namespace>/charityevals-results results-cc-by-4.0.csv results.csv --repo-type dataset
hf upload <namespace>/charityevals-results README.md README.md --repo-type dataset
```

  The card (`README.md`) starts with YAML that sets the licence, then says what a row is, what the units
  are, that the figures are estimates at default values with plausible ranges, that the rows are only the
  CC BY 4.0 models, and links the site and CITATION.cff:

```yaml
---
license: cc-by-4.0
pretty_name: charityevals cost-effectiveness results
language: [en]
tags: [cost-effectiveness, charity, effective-giving, global-health, animal-welfare]
size_categories: [n<1K]
---
```

## Kaggle

- [ ] New Dataset (kaggle.com › Datasets › New), upload `results-cc-by-4.0.csv`, licence
      "Attribution 4.0 International (CC BY 4.0)". Kaggle's licence list has no CC BY-NC-SA 3.0 US, which is
      another reason the GiveWell rows stay out.
- [ ] Or with the Kaggle CLI, from a folder holding the CSV and this `dataset-metadata.json`:

```json
{
  "title": "charityevals cost-effectiveness results",
  "id": "<kaggle-user>/charityevals-results",
  "licenses": [{ "name": "CC-BY-4.0" }]
}
```

```bash
kaggle datasets create -p <folder>                       # first time
kaggle datasets version -p <folder> -m "Results of <date>" # updates
```

## Keeping them current

The figures change when models or assumptions change. Re-run `scripts/results-cc-by.py` and upload a new
version (Zenodo: New version; Hugging Face: `hf upload` again; Kaggle: `datasets version`) when a release
changes the rankings, and date the version.
