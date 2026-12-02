// The network parameters live in `@sundial-protocol/btc-provider`, which has no
// dependency on bitcoinjs-lib. They have the same shape as bitcoinjs-lib's
// `Network`, so `NETWORKS.x.info` is passed to it directly throughout the locker;
// tests/network.test.ts checks the values match.
import {
  NETWORKS as PROVIDER_NETWORKS,
  type NetworkType,
} from "@sundial-protocol/btc-provider";

// The provider also knows testnet4. The locker has not been run there, so it
// keeps to the networks bitcoinjs-lib defines.
export const NETWORKS: { [key: string]: NetworkType } = {
  bitcoin: PROVIDER_NETWORKS.bitcoin,
  testnet: PROVIDER_NETWORKS.testnet,
  regtest: PROVIDER_NETWORKS.regtest,
};

/**
 * The network for a name or a network object. A name must be a key of
 * {@link NETWORKS}: "bitcoin" (mainnet), "testnet" or "regtest". Anything else
 * throws, so a typo such as "mainnet" or a network the locker doesn't support,
 * such as "testnet4", never falls back to another network.
 */
export function resolveNetwork(network: NetworkType | string): NetworkType {
  if (typeof network === "string") {
    // Own keys only, so a name like "constructor" isn't found on the prototype.
    if (Object.prototype.hasOwnProperty.call(NETWORKS, network)) {
      return NETWORKS[network];
    }
    throw new Error(
      `Unknown network: ${network}. Use ${Object.keys(NETWORKS).join(", ")} ` +
        `(Bitcoin mainnet is "bitcoin").`,
    );
  }
  if (network && typeof network === "object" && network.info && network.name) {
    return network;
  }
  throw new Error(`Unknown network: ${String(network)}`);
}

export type { NetworkType };
