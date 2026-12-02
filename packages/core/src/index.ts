/**
 * Main entry point for BTC Locker library
 */

export * as bitcoin from "bitcoinjs-lib";
// Import the modular BTCLocker implementation
import BTCLocker, {
  BTCLockerCore,
  KeyPairGenerator,
  TransactionManager,
  ScriptManager,
} from "./locker/index.js";
import {
  TimeUtils,
  ScriptUtils,
  TransactionUtils,
  KeyUtils,
  FeeUtils,
  ValidationUtils,
  MetadataUtils,
  LocktimeUtils,
  Utils,
} from "./utils/index.js";
import { BTCLockerError, ValidationError, TimelockError } from "./errors.js";
import BitcoinAPI from "./bitcoin-api.js";

// Export all types and interfaces
export type {
  KeyPair,
  ScriptInfo,
  UTXO,
  BaseTransactionParams,
  ProtocolFeeParams,
  TimelockConfig,
  EscrowConfig,
  DawnStakeConfig,
  YieldConfig,
  ECCLib,
  InitializedECC,
} from "./types.js";

// Export NetworkType from utils/network
export type { NetworkType } from "./utils/network.js";
export { NETWORKS, resolveNetwork } from "./utils/network.js";
export { FeePriorities } from "./utils/fees.js";
export { TxType, packMetadata, unpackMetadata } from "./utils/metadata.js";

// Export additional interfaces from individual modules
export type { SundialMetadata } from "./utils/metadata.js";
export type { LocktimeTip } from "./utils/locktime.js";

export type { DepositParams } from "./locker/transactions/deposit/deposit.js";

export type { DepositWithScriptParams } from "./locker/transactions/deposit/deposit-with-script.js";

export type { DepositCalculationParams } from "./locker/transactions/deposit/calculate.js";

export type { WithdrawalParams } from "./locker/transactions/withdraw.js";

export type { ClaimParams } from "./locker/transactions/claim.js";

export type { DistributionParams } from "./locker/transactions/distribute.js";

export type {
  SpendingTransactionParams,
  FundingTransactionParams,
  TransactionOutput,
  TransactionSigningParams,
  TransactionSubmissionParams,
  SpendingTransactionSigningParams,
} from "./locker/transactions/generic.js";

// Export BitcoinAPI types and interfaces
export type {
  ApiProvider,
  ApiUrls,
  AddressInfo,
  ApiUTXO,
  FeeEstimates,
  BroadcastResult,
  ChainTip,
} from "./bitcoin-api.js";

import { resolveNetwork } from "./utils/network.js";

/**
 * Factory function to create an initialized BTCLocker instance
 * @param network - Network ('bitcoin', 'testnet', 'regtest'). Any other name
 * throws; Bitcoin mainnet is 'bitcoin'.
 * @param api - Optional pre-configured BitcoinAPI instance
 * @returns Initialized BTCLocker instance
 * @example
 * // Using string network name
 * const locker = await createBTCLocker('testnet');
 *
 * // With a custom API instance
 * const api = new BitcoinAPI('testnet', 'mempool');
 * const locker = await createBTCLocker('testnet', api);
 */
export async function createBTCLocker(
  network: string = "testnet",
  api?: BitcoinAPI,
): Promise<BTCLocker> {
  const locker = new BTCLocker(resolveNetwork(network), api);
  await locker.init();
  return locker;
}

export {
  BTCLocker,
  BTCLockerCore,
  KeyPairGenerator,
  TransactionManager,
  ScriptManager,
  BitcoinAPI,
  TimeUtils,
  ScriptUtils,
  TransactionUtils,
  KeyUtils,
  FeeUtils,
  ValidationUtils,
  MetadataUtils,
  LocktimeUtils,
  Utils,
  BTCLockerError,
  ValidationError,
  TimelockError,
};

// Default export
export default {
  BTCLocker,
  BTCLockerCore,
  KeyPairGenerator,
  TransactionManager,
  ScriptManager,
  BitcoinAPI,
  createBTCLocker,
  TimeUtils,
  ScriptUtils,
  TransactionUtils,
  KeyUtils,
  FeeUtils,
  ValidationUtils,
  MetadataUtils,
  LocktimeUtils,
  Utils,
  BTCLockerError,
  ValidationError,
  TimelockError,
};
