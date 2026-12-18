# Dietrich Eubank — Public Technology Portfolio

**[Portfolio website](https://dietricheubank.github.io/)** · [GitHub profile](https://github.com/dietricheubank)

A static, accessible-minded portfolio bringing together technology leadership, distributed AI engineering, public decision tools, case studies and educational demos.

## Website sections

| Area | Link | What is available |
|---|---|---|
| Home | [Portfolio](https://dietricheubank.github.io/) | Featured work and clear professional positioning |
| Engineering | [Forge case study](https://dietricheubank.github.io/case-studies/forge.html) | Public, generalized architecture and reliability lessons |
| Leadership | [Leadership case studies](https://dietricheubank.github.io/case-studies/) | Clinical PC modernization, Teams Calling and managed Linux endpoints, written at a leadership level |
| Portfolio decisions | [Project Priority Studio 2.0](https://dietricheubank.github.io/tools/priority-scoring/v2.html) | Weighted scores, benefit-effort chart, dependency-aware capacity shortlist, CSV and printable report |
| AI operations | [Human approval demo](https://dietricheubank.github.io/demos/ai-ops/) | Synthetic incident workflow with approval gate and simulated audit |
| Leadership | [IT Leadership Playbook](https://dietricheubank.github.io/leadership/) | Five editable public Markdown templates |
| Writing | [Insights](https://dietricheubank.github.io/insights/) | Three short engineering and leadership articles |
| Simulation | [Clinical rollout readiness simulator](https://dietricheubank.github.io/lab/clinical-endpoints/) | Interactive or educational resource |
| Simulation | [Clinical modernization executive dashboard](https://dietricheubank.github.io/lab/clinical-dashboard/) | Interactive or educational resource |
| Simulation | [Unified communications migration simulator](https://dietricheubank.github.io/lab/uc-migration/) | Interactive or educational resource |
| Service management | [Interactive technology scorecard](https://dietricheubank.github.io/demos/technology-scorecard/) | Interactive or educational resource |
| Portfolio decisions | [Interactive IT investment optimizer](https://dietricheubank.github.io/demos/investment-optimizer/) | Interactive or educational resource |
| Education | [PMO First Principles course](https://dietricheubank.github.io/pmo-first-principles/) | Interactive or educational resource |
| Biography | [About](https://dietricheubank.github.io/about/) | Professional background and principles |

## Repository map

- `index.html` — homepage
- `assets/` — architecture, demo and scorecard visuals, shared CSS
- `case-studies/` — public leadership and engineering case studies
- `demos/` — fictional AI workflow, technology scorecard and investment optimizer
- `lab/` — clinical rollout, executive dashboard and communications migration simulations
- `pmo-first-principles/` — project leadership course
- `tools/priority-scoring/` — classic scorer, v2, Python reference and tests
- `leadership/templates/` — reusable governance worksheets
- `insights/` — public technical and leadership writing
- `tests/` — local link/asset validation and JavaScript simulator regression tests
- `.github/workflows/` — GitHub Actions checks
- `robots.txt` and `sitemap.xml` — basic discoverability

## Run locally

Open `index.html` in a browser to preview the homepage. For correct root-relative navigation between subpages, serve the repository root locally:

```bash
python -m http.server 8000
```

Open `http://localhost:8000/`.

## Run checks

```bash
python -m unittest discover -s tests -v
(cd tools/priority-scoring && python -m unittest -v test_scoring.py)
```

The JavaScript simulator regression tests use Node.js's built-in test runner (Node.js 20 or newer recommended). From the repository root, run:

```bash
node --test tests/*.test.cjs
```

These tests exercise simulator logic using lightweight DOM test doubles; they do not replace browser or accessibility testing.

GitHub Actions runs validation checks for relevant changes.

## Accuracy and confidentiality

Scoring scenarios and incident events are **fictional**. Diagrams are **illustrative**, not live configuration exports. No real AI systems, employer environments, customer data, patient records, secret keys, or private network details are connected to these public demos.

The portfolio does not present unverified project outcome metrics. Site analytics and a public contact form have intentionally not been added to avoid unnecessary third-party data collection; GitHub provides a public contact path. For professional background and contact, see [LinkedIn](https://www.linkedin.com/in/dietrich-eubank-83043810/).

## License

MIT License applies to original code and documentation in this repository, unless otherwise noted. Third-party trademarks remain the property of their respective owners.
