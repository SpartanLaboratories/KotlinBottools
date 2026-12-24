package com.spartanlabs.testing.component.bottools.storage

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.bottools.storage.InMemoryStorage
import com.spartanlabs.bottools.storage.PluginKvStore
import com.spartanlabs.testing.support.bottools.storage.PluginKvStoreContract
//endregion

/**
 * Component tests - [InMemoryStorage] as [PluginKvStore], held to the port's whole contract, [PluginKvStoreContract].
 */
class InMemoryPluginKvStoreTest : PluginKvStoreContract() {
    override suspend fun openStore(): PluginKvStore = InMemoryStorage()
}
