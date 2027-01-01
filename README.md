# library-diplomacy

A library of diplomacy-related items like `Interaction`s, `Proposal`s, `Declaration`s, etc.

This style of library will slowly replace all the individual `base-x-y` style repos to reduce the overall number of
repos, since this approach is just as re-usable.

## Declarations

`Peace`, `War`, `Ceasefire` and `Alliance` (each re-exported from its base-diplomacy-declaration-* package; an
`Alliance` is a `Peace`), and the one-way `ShamPeace` and `Vendetta`.

## Meeting

`contactRules(prefix, dependencies)` (`lib/contactRules`) has each unit look round for somebody its player hasn't met:
once it has moved, once it's made, and as its player's turn starts. Whom it then meets is for the rule set's own
`MakesContact` rules to say, and the first time two players do, one `Contact` is registered between them. Barbarians meet
nobody. `contactMaker(dependencies)` (`lib/contactMaker`) is for a rule set with other times to look round.

## Proposals

Each carries what it needs:

| Proposal | Carries |
|---|---|
| `OfferPeace`, `OfferCeasefire`, `ProposeAlliance`, `CancelAlliance`, `AskAlly`, `DemandWithdrawal`, `ShareMaps` | nothing |
| `OfferPeaceWithGift` | `kind()`, `gifts()` |
| `CancelTreaty` | `with()`: the third player |
| `JoinWar` | `against()`: the third player |
| `DemandTribute` | `tribute()`: gold or an advance; `kind()` |
| `Gift` | `gift()`: gold, an advance or a unit; `kind()` is `'gold'`, `'advance'` or `'unit'` |
| `SellAdvance` | `advance()` and its `price()` in gold |
| `ExchangeKnowledge` | `advances()` |

Each is a `ProposeDeal` (core-diplomacy), and takes the `Deal` (core-deal) it puts as an argument after the rule registry.
What a deal gives is carried out as it's accepted, before the rule set's `Resolved` rules are run. With no deal (the
default), what it does once it's accepted is those rules' to do.

`DemandTribute`, `Gift`, `JoinWar` and `SellAdvance` can also say which proposal they are the price of, or a concession
for (`about()`).
