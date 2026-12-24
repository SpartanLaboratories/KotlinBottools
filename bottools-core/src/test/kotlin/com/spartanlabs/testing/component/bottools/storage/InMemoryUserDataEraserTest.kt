package com.spartanlabs.testing.component.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.testing.support.bottools.storage.StorageUnderTest
import com.spartanlabs.testing.support.bottools.storage.UserDataEraserContract
//endregion

/**
 * Component tests - [InMemoryStorage] as the eraser of its own data, held to the port's whole contract,
 * [UserDataEraserContract].
 */
class InMemoryUserDataEraserTest : UserDataEraserContract() {
    override suspend fun openStorage(): StorageUnderTest =
        InMemoryStorage().let { StorageUnderTest(it, it, it, it, it, it) }
}
