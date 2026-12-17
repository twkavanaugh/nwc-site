# After launch: things to come back to

Set aside on purpose because the church's content isn't ready yet.

## Menu items taken off (Todd, 2026-12-17)

None had a page; they showed in the menu as dimmed, unclickable items. To bring one back: get the
content, build its page in `site/src/pages/`, then put its line back in its group in
`site/src/components/Nav.astro` with an `href`.

| Item | Menu and column | Menu description | Needed |
|---|---|---|---|
| Local Outreach | Mission, Reach | Loving Wake Forest in word and deed. | Page text, contact, photo |
| Serve the Church | Mission, Equip & Serve (now "Equip"; restore the name) | Find your place to give and grow. | Page text, list of serving teams, contact |
| Leadership | About, Get Involved | The team who shepherds North Wake. | Names, roles, short bios, photos |
| Adult Discipleship | Community, Groups & Classes (now "Groups"; restore the name) | Sunday classes for every season of faith. | Page text, class list, times, rooms |
| Young Adults | Community, Men, Women & Life Stage | 20s & 30s doing life together. | Page text, meeting times, contact |

Adult Discipleship was also in the footer's Belong list (`/community/adult-discipleship`, which had
no page behind it). Add it back there too (`site/src/components/Footer.astro`).
