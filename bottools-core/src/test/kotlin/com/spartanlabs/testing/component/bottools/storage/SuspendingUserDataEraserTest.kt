package com.spartanlabs.testing.component.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.bottools.storage.StorageUnderTest
import com.spartanlabs.testing.support.bottools.storage.SuspendingStorage
import com.spartanlabs.testing.support.bottools.storage.UserDataEraserContract
//endregion

/**
 * Component tests - [SuspendingStorage] as the eraser of its own data: the port's whole contract,
 * [UserDataEraserContract], holds for a store that runs each call on another dispatcher.
 */
class SuspendingUserDataEraserTest : UserDataEraserContract() {
    override suspend fun openStorage(): StorageUnderTest =
        SuspendingStorage().let { StorageUnderTest(it, it, it, it, it, it) }
}
