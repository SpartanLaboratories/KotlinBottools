package com.spartanlabs.testing.component.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.bottools.storage.SubscriptionStore
import com.spartanlabs.testing.support.bottools.storage.SubscriptionStoreContract
//endregion

/**
 * Component tests - [InMemoryStorage] as [SubscriptionStore], held to the port's whole contract,
 * [SubscriptionStoreContract].
 */
class InMemorySubscriptionStoreTest : SubscriptionStoreContract() {
    override suspend fun openStore(): SubscriptionStore = InMemoryStorage()
}
