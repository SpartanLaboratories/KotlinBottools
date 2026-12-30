# StoredText.kt (stage 4)

## What

A private property moves above the function that reads it.

## Why

It is the one place in the repository that the new detekt rule reports. The early read did no harm here.

## Where

- **Location:** `bottools-core/src/main/kotlin/com/spartanlabs/bottools/storage/StoredText.kt`
- **Integration:** inside `StoredText`; no caller sees a difference.
- **Impact:** no behaviour change and no ABI lines.

## How

```diff
@@ -25,6 +25,9 @@
     /** The order of texts in every store: by their UTF-8 bytes, each taken as unsigned. */
     val ORDER: Comparator<String> =
         Comparator { one, other -> Arrays.compareUnsigned(one.toByteArray(), other.toByteArray()) }
+
+    // The UTF-16 surrogate range. codePoints() returns a value in it only for a surrogate that is unpaired.
+    private val SURROGATES = 0xD800..0xDFFF
 
     /**
      * Throws [IllegalArgumentException] when [text] holds U+0000 or an unpaired surrogate. Any length is accepted, the
@@ -63,7 +66,4 @@
             "$what must be 1 to $maxLength characters long"
         }
     }
-
-    // The UTF-16 surrogate range. codePoints() returns a value in it only for a surrogate that is unpaired.
-    private val SURROGATES = 0xD800..0xDFFF
 }
```

- The property and its comment move together, unchanged.
