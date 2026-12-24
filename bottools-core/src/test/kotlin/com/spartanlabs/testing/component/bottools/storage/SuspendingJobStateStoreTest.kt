package com.spartanlabs.testing.component.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.storage.JobStateStore
import com.spartanlabs.testing.support.bottools.storage.JobStateStoreContract
import com.spartanlabs.testing.support.bottools.storage.SuspendingStorage
//endregion

/**
 * Component tests - [SuspendingStorage] as [JobStateStore]: the port's whole contract, [JobStateStoreContract], holds
 * for a store that runs each call on another dispatcher.
 */
class SuspendingJobStateStoreTest : JobStateStoreContract() {
    override suspend fun openStore(): JobStateStore = SuspendingStorage()
}
