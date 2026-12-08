# Easy travel content

`travel-data.js` provides 14 friendly NZ questions plus 14 each for Australia,
Japan and the United Kingdom. Each record now includes a fixed game category;
answers are genuinely distinct facts, aliases only cover the same answer, and
each question has a 100-km option. Sources use government or national-tourism
starting points, with DOC and NZ History used for NZ nature/history.

The country pools are deliberately introductory rather than exhaustive. A
future local editorial review should verify regional wording, especially place
names and culturally specific terms, before competitive use. Each source link now
points at a page that supports the answers (Tourism Australia, the Japan
National Tourism Organization, the Japanese and UK governments, Britannica,
Wikipedia and New Zealand government pages). Home pages and section landing
pages are not allowed; `tests/sources.test.js` checks this. Game kilometres and routes are fictional progress
markers, not travel distances.

## Questions with more than one source

Where the linked page covers only one of a question's answers, the other page is
listed here.

- `jp-mountains`: the Ministry of the Environment page covers Mount Aso; Mount
  Fuji is covered by the [Fujisan World Heritage page](https://whc.unesco.org/en/list/1418/).
- `jp-culture`: Kids Web Japan's [origami](https://web-japan.org/kidsweb/virtual/origami/)
  and [ikebana](https://web-japan.org/kidsweb/virtual/ikebana/) pages. The question links origami.
- `uk-cities`: Britannica's Beatles article covers Liverpool; Old Trafford is in
  [Britannica's Manchester United article](https://www.britannica.com/topic/Manchester-United-FC).
- `uk-landmarks`: Britannica's Big Ben article; Tower Bridge is covered by
  [Britannica's Tower Bridge article](https://www.britannica.com/topic/Tower-Bridge).
