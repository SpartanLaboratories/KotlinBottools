package com.spartanlabs.testing.component.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.storage.AccountLinkStore
import com.spartanlabs.testing.support.bottools.storage.AccountLinkStoreContract
import com.spartanlabs.testing.support.bottools.storage.SuspendingStorage
//endregion

/**
 * Component tests - [SuspendingStorage] as [AccountLinkStore]: the port's whole contract, [AccountLinkStoreContract],
 * holds for a store that runs each call on another dispatcher.
 */
class SuspendingAccountLinkStoreTest : AccountLinkStoreContract() {
    override suspend fun openStore(): AccountLinkStore = SuspendingStorage()
}
