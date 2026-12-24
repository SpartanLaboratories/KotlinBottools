package com.spartanlabs.testing.component.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.storage.AccountLinkStore
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.testing.support.bottools.storage.AccountLinkStoreContract
//endregion

/**
 * Component tests - [InMemoryStorage] as [AccountLinkStore], held to the port's whole contract,
 * [AccountLinkStoreContract].
 */
class InMemoryAccountLinkStoreTest : AccountLinkStoreContract() {
    override suspend fun openStore(): AccountLinkStore = InMemoryStorage()
}
