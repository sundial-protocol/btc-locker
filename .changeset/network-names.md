---
"@sundial-protocol/btc-locker": minor
"@sundial-protocol/btc-locker-cli": patch
---

An unknown network name now throws instead of falling back to testnet. `createBTCLocker("mainnet")` used to return a testnet locker, because Bitcoin mainnet is `"bitcoin"`; it now rejects with `Unknown network: mainnet`, and so does any other name that isn't `"bitcoin"`, `"testnet"` or `"regtest"` (`"testnet4"` included). `new BTCLocker(name)` already threw for most unknown names, and now also does for `""` and for names found only on `Object.prototype`, such as `"constructor"`. `BTCLockerCore` now accepts a network name as well as a network object, as its documentation said.

The lookup is the new `resolveNetwork(nameOrNetwork)`, exported from the package and from `utils/network`. The CLI uses it too, so `--network` with an unknown name is an error rather than testnet; `--network mainnet` still means Bitcoin mainnet.
