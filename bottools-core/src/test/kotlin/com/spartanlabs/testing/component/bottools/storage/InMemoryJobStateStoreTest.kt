package com.spartanlabs.testing.component.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.bottools.storage.JobStateStore
import com.spartanlabs.testing.support.bottools.storage.JobStateStoreContract
//endregion

/**
 * Component tests - [InMemoryStorage] as [JobStateStore], held to the port's whole contract, [JobStateStoreContract].
 */
class InMemoryJobStateStoreTest : JobStateStoreContract() {
    override suspend fun openStore(): JobStateStore = InMemoryStorage()
}
