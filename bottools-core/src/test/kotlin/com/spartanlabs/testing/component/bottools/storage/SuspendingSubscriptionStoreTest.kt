package com.spartanlabs.testing.component.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.storage.SubscriptionStore
import com.spartanlabs.testing.support.bottools.storage.SubscriptionStoreContract
import com.spartanlabs.testing.support.bottools.storage.SuspendingStorage
//endregion

/**
 * Component tests - [SuspendingStorage] as [SubscriptionStore]: the port's whole contract, [SubscriptionStoreContract],
 * holds for a store that runs each call on another dispatcher.
 */
class SuspendingSubscriptionStoreTest : SubscriptionStoreContract() {
    override suspend fun openStore(): SubscriptionStore = SuspendingStorage()
}
