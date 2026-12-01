
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model ArchivedConversation
 * 
 */
export type ArchivedConversation = $Result.DefaultSelection<Prisma.$ArchivedConversationPayload>
/**
 * Model ArchivedMessage
 * 
 */
export type ArchivedMessage = $Result.DefaultSelection<Prisma.$ArchivedMessagePayload>
/**
 * Model ArchiveDeletionLog
 * 
 */
export type ArchiveDeletionLog = $Result.DefaultSelection<Prisma.$ArchiveDeletionLogPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more ArchivedConversations
 * const archivedConversations = await prisma.archivedConversation.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more ArchivedConversations
   * const archivedConversations = await prisma.archivedConversation.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.archivedConversation`: Exposes CRUD operations for the **ArchivedConversation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ArchivedConversations
    * const archivedConversations = await prisma.archivedConversation.findMany()
    * ```
    */
  get archivedConversation(): Prisma.ArchivedConversationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.archivedMessage`: Exposes CRUD operations for the **ArchivedMessage** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ArchivedMessages
    * const archivedMessages = await prisma.archivedMessage.findMany()
    * ```
    */
  get archivedMessage(): Prisma.ArchivedMessageDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.archiveDeletionLog`: Exposes CRUD operations for the **ArchiveDeletionLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ArchiveDeletionLogs
    * const archiveDeletionLogs = await prisma.archiveDeletionLog.findMany()
    * ```
    */
  get archiveDeletionLog(): Prisma.ArchiveDeletionLogDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    ArchivedConversation: 'ArchivedConversation',
    ArchivedMessage: 'ArchivedMessage',
    ArchiveDeletionLog: 'ArchiveDeletionLog'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "archivedConversation" | "archivedMessage" | "archiveDeletionLog"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      ArchivedConversation: {
        payload: Prisma.$ArchivedConversationPayload<ExtArgs>
        fields: Prisma.ArchivedConversationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ArchivedConversationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedConversationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ArchivedConversationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedConversationPayload>
          }
          findFirst: {
            args: Prisma.ArchivedConversationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedConversationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ArchivedConversationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedConversationPayload>
          }
          findMany: {
            args: Prisma.ArchivedConversationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedConversationPayload>[]
          }
          create: {
            args: Prisma.ArchivedConversationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedConversationPayload>
          }
          createMany: {
            args: Prisma.ArchivedConversationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.ArchivedConversationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedConversationPayload>
          }
          update: {
            args: Prisma.ArchivedConversationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedConversationPayload>
          }
          deleteMany: {
            args: Prisma.ArchivedConversationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ArchivedConversationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ArchivedConversationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedConversationPayload>
          }
          aggregate: {
            args: Prisma.ArchivedConversationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateArchivedConversation>
          }
          groupBy: {
            args: Prisma.ArchivedConversationGroupByArgs<ExtArgs>
            result: $Utils.Optional<ArchivedConversationGroupByOutputType>[]
          }
          count: {
            args: Prisma.ArchivedConversationCountArgs<ExtArgs>
            result: $Utils.Optional<ArchivedConversationCountAggregateOutputType> | number
          }
        }
      }
      ArchivedMessage: {
        payload: Prisma.$ArchivedMessagePayload<ExtArgs>
        fields: Prisma.ArchivedMessageFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ArchivedMessageFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedMessagePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ArchivedMessageFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedMessagePayload>
          }
          findFirst: {
            args: Prisma.ArchivedMessageFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedMessagePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ArchivedMessageFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedMessagePayload>
          }
          findMany: {
            args: Prisma.ArchivedMessageFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedMessagePayload>[]
          }
          create: {
            args: Prisma.ArchivedMessageCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedMessagePayload>
          }
          createMany: {
            args: Prisma.ArchivedMessageCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.ArchivedMessageDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedMessagePayload>
          }
          update: {
            args: Prisma.ArchivedMessageUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedMessagePayload>
          }
          deleteMany: {
            args: Prisma.ArchivedMessageDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ArchivedMessageUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ArchivedMessageUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedMessagePayload>
          }
          aggregate: {
            args: Prisma.ArchivedMessageAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateArchivedMessage>
          }
          groupBy: {
            args: Prisma.ArchivedMessageGroupByArgs<ExtArgs>
            result: $Utils.Optional<ArchivedMessageGroupByOutputType>[]
          }
          count: {
            args: Prisma.ArchivedMessageCountArgs<ExtArgs>
            result: $Utils.Optional<ArchivedMessageCountAggregateOutputType> | number
          }
        }
      }
      ArchiveDeletionLog: {
        payload: Prisma.$ArchiveDeletionLogPayload<ExtArgs>
        fields: Prisma.ArchiveDeletionLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ArchiveDeletionLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchiveDeletionLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ArchiveDeletionLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchiveDeletionLogPayload>
          }
          findFirst: {
            args: Prisma.ArchiveDeletionLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchiveDeletionLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ArchiveDeletionLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchiveDeletionLogPayload>
          }
          findMany: {
            args: Prisma.ArchiveDeletionLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchiveDeletionLogPayload>[]
          }
          create: {
            args: Prisma.ArchiveDeletionLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchiveDeletionLogPayload>
          }
          createMany: {
            args: Prisma.ArchiveDeletionLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.ArchiveDeletionLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchiveDeletionLogPayload>
          }
          update: {
            args: Prisma.ArchiveDeletionLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchiveDeletionLogPayload>
          }
          deleteMany: {
            args: Prisma.ArchiveDeletionLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ArchiveDeletionLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ArchiveDeletionLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchiveDeletionLogPayload>
          }
          aggregate: {
            args: Prisma.ArchiveDeletionLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateArchiveDeletionLog>
          }
          groupBy: {
            args: Prisma.ArchiveDeletionLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<ArchiveDeletionLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.ArchiveDeletionLogCountArgs<ExtArgs>
            result: $Utils.Optional<ArchiveDeletionLogCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    archivedConversation?: ArchivedConversationOmit
    archivedMessage?: ArchivedMessageOmit
    archiveDeletionLog?: ArchiveDeletionLogOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type ArchivedConversationCountOutputType
   */

  export type ArchivedConversationCountOutputType = {
    messages: number
    deletionLogs: number
  }

  export type ArchivedConversationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    messages?: boolean | ArchivedConversationCountOutputTypeCountMessagesArgs
    deletionLogs?: boolean | ArchivedConversationCountOutputTypeCountDeletionLogsArgs
  }

  // Custom InputTypes
  /**
   * ArchivedConversationCountOutputType without action
   */
  export type ArchivedConversationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedConversationCountOutputType
     */
    select?: ArchivedConversationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ArchivedConversationCountOutputType without action
   */
  export type ArchivedConversationCountOutputTypeCountMessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArchivedMessageWhereInput
  }

  /**
   * ArchivedConversationCountOutputType without action
   */
  export type ArchivedConversationCountOutputTypeCountDeletionLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArchiveDeletionLogWhereInput
  }


  /**
   * Count Type ArchivedMessageCountOutputType
   */

  export type ArchivedMessageCountOutputType = {
    deletionLogs: number
  }

  export type ArchivedMessageCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    deletionLogs?: boolean | ArchivedMessageCountOutputTypeCountDeletionLogsArgs
  }

  // Custom InputTypes
  /**
   * ArchivedMessageCountOutputType without action
   */
  export type ArchivedMessageCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedMessageCountOutputType
     */
    select?: ArchivedMessageCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ArchivedMessageCountOutputType without action
   */
  export type ArchivedMessageCountOutputTypeCountDeletionLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArchiveDeletionLogWhereInput
  }


  /**
   * Models
   */

  /**
   * Model ArchivedConversation
   */

  export type AggregateArchivedConversation = {
    _count: ArchivedConversationCountAggregateOutputType | null
    _avg: ArchivedConversationAvgAggregateOutputType | null
    _sum: ArchivedConversationSumAggregateOutputType | null
    _min: ArchivedConversationMinAggregateOutputType | null
    _max: ArchivedConversationMaxAggregateOutputType | null
  }

  export type ArchivedConversationAvgAggregateOutputType = {
    id: number | null
    operationalConversationId: number | null
    userOneId: number | null
    userTwoId: number | null
  }

  export type ArchivedConversationSumAggregateOutputType = {
    id: bigint | null
    operationalConversationId: bigint | null
    userOneId: number | null
    userTwoId: number | null
  }

  export type ArchivedConversationMinAggregateOutputType = {
    id: bigint | null
    operationalConversationId: bigint | null
    userOneId: number | null
    userTwoId: number | null
    userOneName: string | null
    userTwoName: string | null
    createdAt: Date | null
  }

  export type ArchivedConversationMaxAggregateOutputType = {
    id: bigint | null
    operationalConversationId: bigint | null
    userOneId: number | null
    userTwoId: number | null
    userOneName: string | null
    userTwoName: string | null
    createdAt: Date | null
  }

  export type ArchivedConversationCountAggregateOutputType = {
    id: number
    operationalConversationId: number
    userOneId: number
    userTwoId: number
    userOneName: number
    userTwoName: number
    createdAt: number
    _all: number
  }


  export type ArchivedConversationAvgAggregateInputType = {
    id?: true
    operationalConversationId?: true
    userOneId?: true
    userTwoId?: true
  }

  export type ArchivedConversationSumAggregateInputType = {
    id?: true
    operationalConversationId?: true
    userOneId?: true
    userTwoId?: true
  }

  export type ArchivedConversationMinAggregateInputType = {
    id?: true
    operationalConversationId?: true
    userOneId?: true
    userTwoId?: true
    userOneName?: true
    userTwoName?: true
    createdAt?: true
  }

  export type ArchivedConversationMaxAggregateInputType = {
    id?: true
    operationalConversationId?: true
    userOneId?: true
    userTwoId?: true
    userOneName?: true
    userTwoName?: true
    createdAt?: true
  }

  export type ArchivedConversationCountAggregateInputType = {
    id?: true
    operationalConversationId?: true
    userOneId?: true
    userTwoId?: true
    userOneName?: true
    userTwoName?: true
    createdAt?: true
    _all?: true
  }

  export type ArchivedConversationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ArchivedConversation to aggregate.
     */
    where?: ArchivedConversationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArchivedConversations to fetch.
     */
    orderBy?: ArchivedConversationOrderByWithRelationInput | ArchivedConversationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ArchivedConversationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArchivedConversations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArchivedConversations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ArchivedConversations
    **/
    _count?: true | ArchivedConversationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ArchivedConversationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ArchivedConversationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ArchivedConversationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ArchivedConversationMaxAggregateInputType
  }

  export type GetArchivedConversationAggregateType<T extends ArchivedConversationAggregateArgs> = {
        [P in keyof T & keyof AggregateArchivedConversation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateArchivedConversation[P]>
      : GetScalarType<T[P], AggregateArchivedConversation[P]>
  }




  export type ArchivedConversationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArchivedConversationWhereInput
    orderBy?: ArchivedConversationOrderByWithAggregationInput | ArchivedConversationOrderByWithAggregationInput[]
    by: ArchivedConversationScalarFieldEnum[] | ArchivedConversationScalarFieldEnum
    having?: ArchivedConversationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ArchivedConversationCountAggregateInputType | true
    _avg?: ArchivedConversationAvgAggregateInputType
    _sum?: ArchivedConversationSumAggregateInputType
    _min?: ArchivedConversationMinAggregateInputType
    _max?: ArchivedConversationMaxAggregateInputType
  }

  export type ArchivedConversationGroupByOutputType = {
    id: bigint
    operationalConversationId: bigint
    userOneId: number
    userTwoId: number
    userOneName: string
    userTwoName: string
    createdAt: Date
    _count: ArchivedConversationCountAggregateOutputType | null
    _avg: ArchivedConversationAvgAggregateOutputType | null
    _sum: ArchivedConversationSumAggregateOutputType | null
    _min: ArchivedConversationMinAggregateOutputType | null
    _max: ArchivedConversationMaxAggregateOutputType | null
  }

  type GetArchivedConversationGroupByPayload<T extends ArchivedConversationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ArchivedConversationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ArchivedConversationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ArchivedConversationGroupByOutputType[P]>
            : GetScalarType<T[P], ArchivedConversationGroupByOutputType[P]>
        }
      >
    >


  export type ArchivedConversationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    operationalConversationId?: boolean
    userOneId?: boolean
    userTwoId?: boolean
    userOneName?: boolean
    userTwoName?: boolean
    createdAt?: boolean
    messages?: boolean | ArchivedConversation$messagesArgs<ExtArgs>
    deletionLogs?: boolean | ArchivedConversation$deletionLogsArgs<ExtArgs>
    _count?: boolean | ArchivedConversationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["archivedConversation"]>



  export type ArchivedConversationSelectScalar = {
    id?: boolean
    operationalConversationId?: boolean
    userOneId?: boolean
    userTwoId?: boolean
    userOneName?: boolean
    userTwoName?: boolean
    createdAt?: boolean
  }

  export type ArchivedConversationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "operationalConversationId" | "userOneId" | "userTwoId" | "userOneName" | "userTwoName" | "createdAt", ExtArgs["result"]["archivedConversation"]>
  export type ArchivedConversationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    messages?: boolean | ArchivedConversation$messagesArgs<ExtArgs>
    deletionLogs?: boolean | ArchivedConversation$deletionLogsArgs<ExtArgs>
    _count?: boolean | ArchivedConversationCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $ArchivedConversationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ArchivedConversation"
    objects: {
      messages: Prisma.$ArchivedMessagePayload<ExtArgs>[]
      deletionLogs: Prisma.$ArchiveDeletionLogPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      operationalConversationId: bigint
      userOneId: number
      userTwoId: number
      userOneName: string
      userTwoName: string
      createdAt: Date
    }, ExtArgs["result"]["archivedConversation"]>
    composites: {}
  }

  type ArchivedConversationGetPayload<S extends boolean | null | undefined | ArchivedConversationDefaultArgs> = $Result.GetResult<Prisma.$ArchivedConversationPayload, S>

  type ArchivedConversationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ArchivedConversationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ArchivedConversationCountAggregateInputType | true
    }

  export interface ArchivedConversationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ArchivedConversation'], meta: { name: 'ArchivedConversation' } }
    /**
     * Find zero or one ArchivedConversation that matches the filter.
     * @param {ArchivedConversationFindUniqueArgs} args - Arguments to find a ArchivedConversation
     * @example
     * // Get one ArchivedConversation
     * const archivedConversation = await prisma.archivedConversation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ArchivedConversationFindUniqueArgs>(args: SelectSubset<T, ArchivedConversationFindUniqueArgs<ExtArgs>>): Prisma__ArchivedConversationClient<$Result.GetResult<Prisma.$ArchivedConversationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ArchivedConversation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ArchivedConversationFindUniqueOrThrowArgs} args - Arguments to find a ArchivedConversation
     * @example
     * // Get one ArchivedConversation
     * const archivedConversation = await prisma.archivedConversation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ArchivedConversationFindUniqueOrThrowArgs>(args: SelectSubset<T, ArchivedConversationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ArchivedConversationClient<$Result.GetResult<Prisma.$ArchivedConversationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ArchivedConversation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedConversationFindFirstArgs} args - Arguments to find a ArchivedConversation
     * @example
     * // Get one ArchivedConversation
     * const archivedConversation = await prisma.archivedConversation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ArchivedConversationFindFirstArgs>(args?: SelectSubset<T, ArchivedConversationFindFirstArgs<ExtArgs>>): Prisma__ArchivedConversationClient<$Result.GetResult<Prisma.$ArchivedConversationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ArchivedConversation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedConversationFindFirstOrThrowArgs} args - Arguments to find a ArchivedConversation
     * @example
     * // Get one ArchivedConversation
     * const archivedConversation = await prisma.archivedConversation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ArchivedConversationFindFirstOrThrowArgs>(args?: SelectSubset<T, ArchivedConversationFindFirstOrThrowArgs<ExtArgs>>): Prisma__ArchivedConversationClient<$Result.GetResult<Prisma.$ArchivedConversationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ArchivedConversations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedConversationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ArchivedConversations
     * const archivedConversations = await prisma.archivedConversation.findMany()
     * 
     * // Get first 10 ArchivedConversations
     * const archivedConversations = await prisma.archivedConversation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const archivedConversationWithIdOnly = await prisma.archivedConversation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ArchivedConversationFindManyArgs>(args?: SelectSubset<T, ArchivedConversationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArchivedConversationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ArchivedConversation.
     * @param {ArchivedConversationCreateArgs} args - Arguments to create a ArchivedConversation.
     * @example
     * // Create one ArchivedConversation
     * const ArchivedConversation = await prisma.archivedConversation.create({
     *   data: {
     *     // ... data to create a ArchivedConversation
     *   }
     * })
     * 
     */
    create<T extends ArchivedConversationCreateArgs>(args: SelectSubset<T, ArchivedConversationCreateArgs<ExtArgs>>): Prisma__ArchivedConversationClient<$Result.GetResult<Prisma.$ArchivedConversationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ArchivedConversations.
     * @param {ArchivedConversationCreateManyArgs} args - Arguments to create many ArchivedConversations.
     * @example
     * // Create many ArchivedConversations
     * const archivedConversation = await prisma.archivedConversation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ArchivedConversationCreateManyArgs>(args?: SelectSubset<T, ArchivedConversationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a ArchivedConversation.
     * @param {ArchivedConversationDeleteArgs} args - Arguments to delete one ArchivedConversation.
     * @example
     * // Delete one ArchivedConversation
     * const ArchivedConversation = await prisma.archivedConversation.delete({
     *   where: {
     *     // ... filter to delete one ArchivedConversation
     *   }
     * })
     * 
     */
    delete<T extends ArchivedConversationDeleteArgs>(args: SelectSubset<T, ArchivedConversationDeleteArgs<ExtArgs>>): Prisma__ArchivedConversationClient<$Result.GetResult<Prisma.$ArchivedConversationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ArchivedConversation.
     * @param {ArchivedConversationUpdateArgs} args - Arguments to update one ArchivedConversation.
     * @example
     * // Update one ArchivedConversation
     * const archivedConversation = await prisma.archivedConversation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ArchivedConversationUpdateArgs>(args: SelectSubset<T, ArchivedConversationUpdateArgs<ExtArgs>>): Prisma__ArchivedConversationClient<$Result.GetResult<Prisma.$ArchivedConversationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ArchivedConversations.
     * @param {ArchivedConversationDeleteManyArgs} args - Arguments to filter ArchivedConversations to delete.
     * @example
     * // Delete a few ArchivedConversations
     * const { count } = await prisma.archivedConversation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ArchivedConversationDeleteManyArgs>(args?: SelectSubset<T, ArchivedConversationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ArchivedConversations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedConversationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ArchivedConversations
     * const archivedConversation = await prisma.archivedConversation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ArchivedConversationUpdateManyArgs>(args: SelectSubset<T, ArchivedConversationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ArchivedConversation.
     * @param {ArchivedConversationUpsertArgs} args - Arguments to update or create a ArchivedConversation.
     * @example
     * // Update or create a ArchivedConversation
     * const archivedConversation = await prisma.archivedConversation.upsert({
     *   create: {
     *     // ... data to create a ArchivedConversation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ArchivedConversation we want to update
     *   }
     * })
     */
    upsert<T extends ArchivedConversationUpsertArgs>(args: SelectSubset<T, ArchivedConversationUpsertArgs<ExtArgs>>): Prisma__ArchivedConversationClient<$Result.GetResult<Prisma.$ArchivedConversationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ArchivedConversations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedConversationCountArgs} args - Arguments to filter ArchivedConversations to count.
     * @example
     * // Count the number of ArchivedConversations
     * const count = await prisma.archivedConversation.count({
     *   where: {
     *     // ... the filter for the ArchivedConversations we want to count
     *   }
     * })
    **/
    count<T extends ArchivedConversationCountArgs>(
      args?: Subset<T, ArchivedConversationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ArchivedConversationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ArchivedConversation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedConversationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ArchivedConversationAggregateArgs>(args: Subset<T, ArchivedConversationAggregateArgs>): Prisma.PrismaPromise<GetArchivedConversationAggregateType<T>>

    /**
     * Group by ArchivedConversation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedConversationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ArchivedConversationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ArchivedConversationGroupByArgs['orderBy'] }
        : { orderBy?: ArchivedConversationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ArchivedConversationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetArchivedConversationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ArchivedConversation model
   */
  readonly fields: ArchivedConversationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ArchivedConversation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ArchivedConversationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    messages<T extends ArchivedConversation$messagesArgs<ExtArgs> = {}>(args?: Subset<T, ArchivedConversation$messagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArchivedMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    deletionLogs<T extends ArchivedConversation$deletionLogsArgs<ExtArgs> = {}>(args?: Subset<T, ArchivedConversation$deletionLogsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArchiveDeletionLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ArchivedConversation model
   */
  interface ArchivedConversationFieldRefs {
    readonly id: FieldRef<"ArchivedConversation", 'BigInt'>
    readonly operationalConversationId: FieldRef<"ArchivedConversation", 'BigInt'>
    readonly userOneId: FieldRef<"ArchivedConversation", 'Int'>
    readonly userTwoId: FieldRef<"ArchivedConversation", 'Int'>
    readonly userOneName: FieldRef<"ArchivedConversation", 'String'>
    readonly userTwoName: FieldRef<"ArchivedConversation", 'String'>
    readonly createdAt: FieldRef<"ArchivedConversation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ArchivedConversation findUnique
   */
  export type ArchivedConversationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedConversation
     */
    select?: ArchivedConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedConversation
     */
    omit?: ArchivedConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedConversationInclude<ExtArgs> | null
    /**
     * Filter, which ArchivedConversation to fetch.
     */
    where: ArchivedConversationWhereUniqueInput
  }

  /**
   * ArchivedConversation findUniqueOrThrow
   */
  export type ArchivedConversationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedConversation
     */
    select?: ArchivedConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedConversation
     */
    omit?: ArchivedConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedConversationInclude<ExtArgs> | null
    /**
     * Filter, which ArchivedConversation to fetch.
     */
    where: ArchivedConversationWhereUniqueInput
  }

  /**
   * ArchivedConversation findFirst
   */
  export type ArchivedConversationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedConversation
     */
    select?: ArchivedConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedConversation
     */
    omit?: ArchivedConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedConversationInclude<ExtArgs> | null
    /**
     * Filter, which ArchivedConversation to fetch.
     */
    where?: ArchivedConversationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArchivedConversations to fetch.
     */
    orderBy?: ArchivedConversationOrderByWithRelationInput | ArchivedConversationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ArchivedConversations.
     */
    cursor?: ArchivedConversationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArchivedConversations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArchivedConversations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ArchivedConversations.
     */
    distinct?: ArchivedConversationScalarFieldEnum | ArchivedConversationScalarFieldEnum[]
  }

  /**
   * ArchivedConversation findFirstOrThrow
   */
  export type ArchivedConversationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedConversation
     */
    select?: ArchivedConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedConversation
     */
    omit?: ArchivedConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedConversationInclude<ExtArgs> | null
    /**
     * Filter, which ArchivedConversation to fetch.
     */
    where?: ArchivedConversationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArchivedConversations to fetch.
     */
    orderBy?: ArchivedConversationOrderByWithRelationInput | ArchivedConversationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ArchivedConversations.
     */
    cursor?: ArchivedConversationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArchivedConversations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArchivedConversations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ArchivedConversations.
     */
    distinct?: ArchivedConversationScalarFieldEnum | ArchivedConversationScalarFieldEnum[]
  }

  /**
   * ArchivedConversation findMany
   */
  export type ArchivedConversationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedConversation
     */
    select?: ArchivedConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedConversation
     */
    omit?: ArchivedConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedConversationInclude<ExtArgs> | null
    /**
     * Filter, which ArchivedConversations to fetch.
     */
    where?: ArchivedConversationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArchivedConversations to fetch.
     */
    orderBy?: ArchivedConversationOrderByWithRelationInput | ArchivedConversationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ArchivedConversations.
     */
    cursor?: ArchivedConversationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArchivedConversations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArchivedConversations.
     */
    skip?: number
    distinct?: ArchivedConversationScalarFieldEnum | ArchivedConversationScalarFieldEnum[]
  }

  /**
   * ArchivedConversation create
   */
  export type ArchivedConversationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedConversation
     */
    select?: ArchivedConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedConversation
     */
    omit?: ArchivedConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedConversationInclude<ExtArgs> | null
    /**
     * The data needed to create a ArchivedConversation.
     */
    data: XOR<ArchivedConversationCreateInput, ArchivedConversationUncheckedCreateInput>
  }

  /**
   * ArchivedConversation createMany
   */
  export type ArchivedConversationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ArchivedConversations.
     */
    data: ArchivedConversationCreateManyInput | ArchivedConversationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ArchivedConversation update
   */
  export type ArchivedConversationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedConversation
     */
    select?: ArchivedConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedConversation
     */
    omit?: ArchivedConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedConversationInclude<ExtArgs> | null
    /**
     * The data needed to update a ArchivedConversation.
     */
    data: XOR<ArchivedConversationUpdateInput, ArchivedConversationUncheckedUpdateInput>
    /**
     * Choose, which ArchivedConversation to update.
     */
    where: ArchivedConversationWhereUniqueInput
  }

  /**
   * ArchivedConversation updateMany
   */
  export type ArchivedConversationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ArchivedConversations.
     */
    data: XOR<ArchivedConversationUpdateManyMutationInput, ArchivedConversationUncheckedUpdateManyInput>
    /**
     * Filter which ArchivedConversations to update
     */
    where?: ArchivedConversationWhereInput
    /**
     * Limit how many ArchivedConversations to update.
     */
    limit?: number
  }

  /**
   * ArchivedConversation upsert
   */
  export type ArchivedConversationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedConversation
     */
    select?: ArchivedConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedConversation
     */
    omit?: ArchivedConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedConversationInclude<ExtArgs> | null
    /**
     * The filter to search for the ArchivedConversation to update in case it exists.
     */
    where: ArchivedConversationWhereUniqueInput
    /**
     * In case the ArchivedConversation found by the `where` argument doesn't exist, create a new ArchivedConversation with this data.
     */
    create: XOR<ArchivedConversationCreateInput, ArchivedConversationUncheckedCreateInput>
    /**
     * In case the ArchivedConversation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ArchivedConversationUpdateInput, ArchivedConversationUncheckedUpdateInput>
  }

  /**
   * ArchivedConversation delete
   */
  export type ArchivedConversationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedConversation
     */
    select?: ArchivedConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedConversation
     */
    omit?: ArchivedConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedConversationInclude<ExtArgs> | null
    /**
     * Filter which ArchivedConversation to delete.
     */
    where: ArchivedConversationWhereUniqueInput
  }

  /**
   * ArchivedConversation deleteMany
   */
  export type ArchivedConversationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ArchivedConversations to delete
     */
    where?: ArchivedConversationWhereInput
    /**
     * Limit how many ArchivedConversations to delete.
     */
    limit?: number
  }

  /**
   * ArchivedConversation.messages
   */
  export type ArchivedConversation$messagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedMessage
     */
    select?: ArchivedMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedMessage
     */
    omit?: ArchivedMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedMessageInclude<ExtArgs> | null
    where?: ArchivedMessageWhereInput
    orderBy?: ArchivedMessageOrderByWithRelationInput | ArchivedMessageOrderByWithRelationInput[]
    cursor?: ArchivedMessageWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArchivedMessageScalarFieldEnum | ArchivedMessageScalarFieldEnum[]
  }

  /**
   * ArchivedConversation.deletionLogs
   */
  export type ArchivedConversation$deletionLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchiveDeletionLog
     */
    select?: ArchiveDeletionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchiveDeletionLog
     */
    omit?: ArchiveDeletionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchiveDeletionLogInclude<ExtArgs> | null
    where?: ArchiveDeletionLogWhereInput
    orderBy?: ArchiveDeletionLogOrderByWithRelationInput | ArchiveDeletionLogOrderByWithRelationInput[]
    cursor?: ArchiveDeletionLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArchiveDeletionLogScalarFieldEnum | ArchiveDeletionLogScalarFieldEnum[]
  }

  /**
   * ArchivedConversation without action
   */
  export type ArchivedConversationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedConversation
     */
    select?: ArchivedConversationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedConversation
     */
    omit?: ArchivedConversationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedConversationInclude<ExtArgs> | null
  }


  /**
   * Model ArchivedMessage
   */

  export type AggregateArchivedMessage = {
    _count: ArchivedMessageCountAggregateOutputType | null
    _avg: ArchivedMessageAvgAggregateOutputType | null
    _sum: ArchivedMessageSumAggregateOutputType | null
    _min: ArchivedMessageMinAggregateOutputType | null
    _max: ArchivedMessageMaxAggregateOutputType | null
  }

  export type ArchivedMessageAvgAggregateOutputType = {
    id: number | null
    archivedConversationId: number | null
    operationalMessageId: number | null
    senderId: number | null
    receiverId: number | null
    sharedPostId: number | null
  }

  export type ArchivedMessageSumAggregateOutputType = {
    id: bigint | null
    archivedConversationId: bigint | null
    operationalMessageId: bigint | null
    senderId: number | null
    receiverId: number | null
    sharedPostId: number | null
  }

  export type ArchivedMessageMinAggregateOutputType = {
    id: bigint | null
    archivedConversationId: bigint | null
    operationalMessageId: bigint | null
    senderId: number | null
    receiverId: number | null
    senderName: string | null
    receiverName: string | null
    content: string | null
    messageType: string | null
    sharedPostId: number | null
    createdAt: Date | null
  }

  export type ArchivedMessageMaxAggregateOutputType = {
    id: bigint | null
    archivedConversationId: bigint | null
    operationalMessageId: bigint | null
    senderId: number | null
    receiverId: number | null
    senderName: string | null
    receiverName: string | null
    content: string | null
    messageType: string | null
    sharedPostId: number | null
    createdAt: Date | null
  }

  export type ArchivedMessageCountAggregateOutputType = {
    id: number
    archivedConversationId: number
    operationalMessageId: number
    senderId: number
    receiverId: number
    senderName: number
    receiverName: number
    content: number
    messageType: number
    sharedPostId: number
    createdAt: number
    _all: number
  }


  export type ArchivedMessageAvgAggregateInputType = {
    id?: true
    archivedConversationId?: true
    operationalMessageId?: true
    senderId?: true
    receiverId?: true
    sharedPostId?: true
  }

  export type ArchivedMessageSumAggregateInputType = {
    id?: true
    archivedConversationId?: true
    operationalMessageId?: true
    senderId?: true
    receiverId?: true
    sharedPostId?: true
  }

  export type ArchivedMessageMinAggregateInputType = {
    id?: true
    archivedConversationId?: true
    operationalMessageId?: true
    senderId?: true
    receiverId?: true
    senderName?: true
    receiverName?: true
    content?: true
    messageType?: true
    sharedPostId?: true
    createdAt?: true
  }

  export type ArchivedMessageMaxAggregateInputType = {
    id?: true
    archivedConversationId?: true
    operationalMessageId?: true
    senderId?: true
    receiverId?: true
    senderName?: true
    receiverName?: true
    content?: true
    messageType?: true
    sharedPostId?: true
    createdAt?: true
  }

  export type ArchivedMessageCountAggregateInputType = {
    id?: true
    archivedConversationId?: true
    operationalMessageId?: true
    senderId?: true
    receiverId?: true
    senderName?: true
    receiverName?: true
    content?: true
    messageType?: true
    sharedPostId?: true
    createdAt?: true
    _all?: true
  }

  export type ArchivedMessageAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ArchivedMessage to aggregate.
     */
    where?: ArchivedMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArchivedMessages to fetch.
     */
    orderBy?: ArchivedMessageOrderByWithRelationInput | ArchivedMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ArchivedMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArchivedMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArchivedMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ArchivedMessages
    **/
    _count?: true | ArchivedMessageCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ArchivedMessageAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ArchivedMessageSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ArchivedMessageMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ArchivedMessageMaxAggregateInputType
  }

  export type GetArchivedMessageAggregateType<T extends ArchivedMessageAggregateArgs> = {
        [P in keyof T & keyof AggregateArchivedMessage]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateArchivedMessage[P]>
      : GetScalarType<T[P], AggregateArchivedMessage[P]>
  }




  export type ArchivedMessageGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArchivedMessageWhereInput
    orderBy?: ArchivedMessageOrderByWithAggregationInput | ArchivedMessageOrderByWithAggregationInput[]
    by: ArchivedMessageScalarFieldEnum[] | ArchivedMessageScalarFieldEnum
    having?: ArchivedMessageScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ArchivedMessageCountAggregateInputType | true
    _avg?: ArchivedMessageAvgAggregateInputType
    _sum?: ArchivedMessageSumAggregateInputType
    _min?: ArchivedMessageMinAggregateInputType
    _max?: ArchivedMessageMaxAggregateInputType
  }

  export type ArchivedMessageGroupByOutputType = {
    id: bigint
    archivedConversationId: bigint
    operationalMessageId: bigint
    senderId: number
    receiverId: number
    senderName: string
    receiverName: string
    content: string
    messageType: string
    sharedPostId: number | null
    createdAt: Date
    _count: ArchivedMessageCountAggregateOutputType | null
    _avg: ArchivedMessageAvgAggregateOutputType | null
    _sum: ArchivedMessageSumAggregateOutputType | null
    _min: ArchivedMessageMinAggregateOutputType | null
    _max: ArchivedMessageMaxAggregateOutputType | null
  }

  type GetArchivedMessageGroupByPayload<T extends ArchivedMessageGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ArchivedMessageGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ArchivedMessageGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ArchivedMessageGroupByOutputType[P]>
            : GetScalarType<T[P], ArchivedMessageGroupByOutputType[P]>
        }
      >
    >


  export type ArchivedMessageSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    archivedConversationId?: boolean
    operationalMessageId?: boolean
    senderId?: boolean
    receiverId?: boolean
    senderName?: boolean
    receiverName?: boolean
    content?: boolean
    messageType?: boolean
    sharedPostId?: boolean
    createdAt?: boolean
    conversation?: boolean | ArchivedConversationDefaultArgs<ExtArgs>
    deletionLogs?: boolean | ArchivedMessage$deletionLogsArgs<ExtArgs>
    _count?: boolean | ArchivedMessageCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["archivedMessage"]>



  export type ArchivedMessageSelectScalar = {
    id?: boolean
    archivedConversationId?: boolean
    operationalMessageId?: boolean
    senderId?: boolean
    receiverId?: boolean
    senderName?: boolean
    receiverName?: boolean
    content?: boolean
    messageType?: boolean
    sharedPostId?: boolean
    createdAt?: boolean
  }

  export type ArchivedMessageOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "archivedConversationId" | "operationalMessageId" | "senderId" | "receiverId" | "senderName" | "receiverName" | "content" | "messageType" | "sharedPostId" | "createdAt", ExtArgs["result"]["archivedMessage"]>
  export type ArchivedMessageInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    conversation?: boolean | ArchivedConversationDefaultArgs<ExtArgs>
    deletionLogs?: boolean | ArchivedMessage$deletionLogsArgs<ExtArgs>
    _count?: boolean | ArchivedMessageCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $ArchivedMessagePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ArchivedMessage"
    objects: {
      conversation: Prisma.$ArchivedConversationPayload<ExtArgs>
      deletionLogs: Prisma.$ArchiveDeletionLogPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      archivedConversationId: bigint
      operationalMessageId: bigint
      senderId: number
      receiverId: number
      senderName: string
      receiverName: string
      content: string
      messageType: string
      sharedPostId: number | null
      createdAt: Date
    }, ExtArgs["result"]["archivedMessage"]>
    composites: {}
  }

  type ArchivedMessageGetPayload<S extends boolean | null | undefined | ArchivedMessageDefaultArgs> = $Result.GetResult<Prisma.$ArchivedMessagePayload, S>

  type ArchivedMessageCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ArchivedMessageFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ArchivedMessageCountAggregateInputType | true
    }

  export interface ArchivedMessageDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ArchivedMessage'], meta: { name: 'ArchivedMessage' } }
    /**
     * Find zero or one ArchivedMessage that matches the filter.
     * @param {ArchivedMessageFindUniqueArgs} args - Arguments to find a ArchivedMessage
     * @example
     * // Get one ArchivedMessage
     * const archivedMessage = await prisma.archivedMessage.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ArchivedMessageFindUniqueArgs>(args: SelectSubset<T, ArchivedMessageFindUniqueArgs<ExtArgs>>): Prisma__ArchivedMessageClient<$Result.GetResult<Prisma.$ArchivedMessagePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ArchivedMessage that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ArchivedMessageFindUniqueOrThrowArgs} args - Arguments to find a ArchivedMessage
     * @example
     * // Get one ArchivedMessage
     * const archivedMessage = await prisma.archivedMessage.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ArchivedMessageFindUniqueOrThrowArgs>(args: SelectSubset<T, ArchivedMessageFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ArchivedMessageClient<$Result.GetResult<Prisma.$ArchivedMessagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ArchivedMessage that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedMessageFindFirstArgs} args - Arguments to find a ArchivedMessage
     * @example
     * // Get one ArchivedMessage
     * const archivedMessage = await prisma.archivedMessage.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ArchivedMessageFindFirstArgs>(args?: SelectSubset<T, ArchivedMessageFindFirstArgs<ExtArgs>>): Prisma__ArchivedMessageClient<$Result.GetResult<Prisma.$ArchivedMessagePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ArchivedMessage that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedMessageFindFirstOrThrowArgs} args - Arguments to find a ArchivedMessage
     * @example
     * // Get one ArchivedMessage
     * const archivedMessage = await prisma.archivedMessage.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ArchivedMessageFindFirstOrThrowArgs>(args?: SelectSubset<T, ArchivedMessageFindFirstOrThrowArgs<ExtArgs>>): Prisma__ArchivedMessageClient<$Result.GetResult<Prisma.$ArchivedMessagePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ArchivedMessages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedMessageFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ArchivedMessages
     * const archivedMessages = await prisma.archivedMessage.findMany()
     * 
     * // Get first 10 ArchivedMessages
     * const archivedMessages = await prisma.archivedMessage.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const archivedMessageWithIdOnly = await prisma.archivedMessage.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ArchivedMessageFindManyArgs>(args?: SelectSubset<T, ArchivedMessageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArchivedMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ArchivedMessage.
     * @param {ArchivedMessageCreateArgs} args - Arguments to create a ArchivedMessage.
     * @example
     * // Create one ArchivedMessage
     * const ArchivedMessage = await prisma.archivedMessage.create({
     *   data: {
     *     // ... data to create a ArchivedMessage
     *   }
     * })
     * 
     */
    create<T extends ArchivedMessageCreateArgs>(args: SelectSubset<T, ArchivedMessageCreateArgs<ExtArgs>>): Prisma__ArchivedMessageClient<$Result.GetResult<Prisma.$ArchivedMessagePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ArchivedMessages.
     * @param {ArchivedMessageCreateManyArgs} args - Arguments to create many ArchivedMessages.
     * @example
     * // Create many ArchivedMessages
     * const archivedMessage = await prisma.archivedMessage.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ArchivedMessageCreateManyArgs>(args?: SelectSubset<T, ArchivedMessageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a ArchivedMessage.
     * @param {ArchivedMessageDeleteArgs} args - Arguments to delete one ArchivedMessage.
     * @example
     * // Delete one ArchivedMessage
     * const ArchivedMessage = await prisma.archivedMessage.delete({
     *   where: {
     *     // ... filter to delete one ArchivedMessage
     *   }
     * })
     * 
     */
    delete<T extends ArchivedMessageDeleteArgs>(args: SelectSubset<T, ArchivedMessageDeleteArgs<ExtArgs>>): Prisma__ArchivedMessageClient<$Result.GetResult<Prisma.$ArchivedMessagePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ArchivedMessage.
     * @param {ArchivedMessageUpdateArgs} args - Arguments to update one ArchivedMessage.
     * @example
     * // Update one ArchivedMessage
     * const archivedMessage = await prisma.archivedMessage.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ArchivedMessageUpdateArgs>(args: SelectSubset<T, ArchivedMessageUpdateArgs<ExtArgs>>): Prisma__ArchivedMessageClient<$Result.GetResult<Prisma.$ArchivedMessagePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ArchivedMessages.
     * @param {ArchivedMessageDeleteManyArgs} args - Arguments to filter ArchivedMessages to delete.
     * @example
     * // Delete a few ArchivedMessages
     * const { count } = await prisma.archivedMessage.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ArchivedMessageDeleteManyArgs>(args?: SelectSubset<T, ArchivedMessageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ArchivedMessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedMessageUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ArchivedMessages
     * const archivedMessage = await prisma.archivedMessage.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ArchivedMessageUpdateManyArgs>(args: SelectSubset<T, ArchivedMessageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ArchivedMessage.
     * @param {ArchivedMessageUpsertArgs} args - Arguments to update or create a ArchivedMessage.
     * @example
     * // Update or create a ArchivedMessage
     * const archivedMessage = await prisma.archivedMessage.upsert({
     *   create: {
     *     // ... data to create a ArchivedMessage
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ArchivedMessage we want to update
     *   }
     * })
     */
    upsert<T extends ArchivedMessageUpsertArgs>(args: SelectSubset<T, ArchivedMessageUpsertArgs<ExtArgs>>): Prisma__ArchivedMessageClient<$Result.GetResult<Prisma.$ArchivedMessagePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ArchivedMessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedMessageCountArgs} args - Arguments to filter ArchivedMessages to count.
     * @example
     * // Count the number of ArchivedMessages
     * const count = await prisma.archivedMessage.count({
     *   where: {
     *     // ... the filter for the ArchivedMessages we want to count
     *   }
     * })
    **/
    count<T extends ArchivedMessageCountArgs>(
      args?: Subset<T, ArchivedMessageCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ArchivedMessageCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ArchivedMessage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedMessageAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ArchivedMessageAggregateArgs>(args: Subset<T, ArchivedMessageAggregateArgs>): Prisma.PrismaPromise<GetArchivedMessageAggregateType<T>>

    /**
     * Group by ArchivedMessage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedMessageGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ArchivedMessageGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ArchivedMessageGroupByArgs['orderBy'] }
        : { orderBy?: ArchivedMessageGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ArchivedMessageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetArchivedMessageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ArchivedMessage model
   */
  readonly fields: ArchivedMessageFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ArchivedMessage.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ArchivedMessageClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    conversation<T extends ArchivedConversationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ArchivedConversationDefaultArgs<ExtArgs>>): Prisma__ArchivedConversationClient<$Result.GetResult<Prisma.$ArchivedConversationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    deletionLogs<T extends ArchivedMessage$deletionLogsArgs<ExtArgs> = {}>(args?: Subset<T, ArchivedMessage$deletionLogsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArchiveDeletionLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ArchivedMessage model
   */
  interface ArchivedMessageFieldRefs {
    readonly id: FieldRef<"ArchivedMessage", 'BigInt'>
    readonly archivedConversationId: FieldRef<"ArchivedMessage", 'BigInt'>
    readonly operationalMessageId: FieldRef<"ArchivedMessage", 'BigInt'>
    readonly senderId: FieldRef<"ArchivedMessage", 'Int'>
    readonly receiverId: FieldRef<"ArchivedMessage", 'Int'>
    readonly senderName: FieldRef<"ArchivedMessage", 'String'>
    readonly receiverName: FieldRef<"ArchivedMessage", 'String'>
    readonly content: FieldRef<"ArchivedMessage", 'String'>
    readonly messageType: FieldRef<"ArchivedMessage", 'String'>
    readonly sharedPostId: FieldRef<"ArchivedMessage", 'Int'>
    readonly createdAt: FieldRef<"ArchivedMessage", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ArchivedMessage findUnique
   */
  export type ArchivedMessageFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedMessage
     */
    select?: ArchivedMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedMessage
     */
    omit?: ArchivedMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedMessageInclude<ExtArgs> | null
    /**
     * Filter, which ArchivedMessage to fetch.
     */
    where: ArchivedMessageWhereUniqueInput
  }

  /**
   * ArchivedMessage findUniqueOrThrow
   */
  export type ArchivedMessageFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedMessage
     */
    select?: ArchivedMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedMessage
     */
    omit?: ArchivedMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedMessageInclude<ExtArgs> | null
    /**
     * Filter, which ArchivedMessage to fetch.
     */
    where: ArchivedMessageWhereUniqueInput
  }

  /**
   * ArchivedMessage findFirst
   */
  export type ArchivedMessageFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedMessage
     */
    select?: ArchivedMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedMessage
     */
    omit?: ArchivedMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedMessageInclude<ExtArgs> | null
    /**
     * Filter, which ArchivedMessage to fetch.
     */
    where?: ArchivedMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArchivedMessages to fetch.
     */
    orderBy?: ArchivedMessageOrderByWithRelationInput | ArchivedMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ArchivedMessages.
     */
    cursor?: ArchivedMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArchivedMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArchivedMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ArchivedMessages.
     */
    distinct?: ArchivedMessageScalarFieldEnum | ArchivedMessageScalarFieldEnum[]
  }

  /**
   * ArchivedMessage findFirstOrThrow
   */
  export type ArchivedMessageFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedMessage
     */
    select?: ArchivedMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedMessage
     */
    omit?: ArchivedMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedMessageInclude<ExtArgs> | null
    /**
     * Filter, which ArchivedMessage to fetch.
     */
    where?: ArchivedMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArchivedMessages to fetch.
     */
    orderBy?: ArchivedMessageOrderByWithRelationInput | ArchivedMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ArchivedMessages.
     */
    cursor?: ArchivedMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArchivedMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArchivedMessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ArchivedMessages.
     */
    distinct?: ArchivedMessageScalarFieldEnum | ArchivedMessageScalarFieldEnum[]
  }

  /**
   * ArchivedMessage findMany
   */
  export type ArchivedMessageFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedMessage
     */
    select?: ArchivedMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedMessage
     */
    omit?: ArchivedMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedMessageInclude<ExtArgs> | null
    /**
     * Filter, which ArchivedMessages to fetch.
     */
    where?: ArchivedMessageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArchivedMessages to fetch.
     */
    orderBy?: ArchivedMessageOrderByWithRelationInput | ArchivedMessageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ArchivedMessages.
     */
    cursor?: ArchivedMessageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArchivedMessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArchivedMessages.
     */
    skip?: number
    distinct?: ArchivedMessageScalarFieldEnum | ArchivedMessageScalarFieldEnum[]
  }

  /**
   * ArchivedMessage create
   */
  export type ArchivedMessageCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedMessage
     */
    select?: ArchivedMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedMessage
     */
    omit?: ArchivedMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedMessageInclude<ExtArgs> | null
    /**
     * The data needed to create a ArchivedMessage.
     */
    data: XOR<ArchivedMessageCreateInput, ArchivedMessageUncheckedCreateInput>
  }

  /**
   * ArchivedMessage createMany
   */
  export type ArchivedMessageCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ArchivedMessages.
     */
    data: ArchivedMessageCreateManyInput | ArchivedMessageCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ArchivedMessage update
   */
  export type ArchivedMessageUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedMessage
     */
    select?: ArchivedMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedMessage
     */
    omit?: ArchivedMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedMessageInclude<ExtArgs> | null
    /**
     * The data needed to update a ArchivedMessage.
     */
    data: XOR<ArchivedMessageUpdateInput, ArchivedMessageUncheckedUpdateInput>
    /**
     * Choose, which ArchivedMessage to update.
     */
    where: ArchivedMessageWhereUniqueInput
  }

  /**
   * ArchivedMessage updateMany
   */
  export type ArchivedMessageUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ArchivedMessages.
     */
    data: XOR<ArchivedMessageUpdateManyMutationInput, ArchivedMessageUncheckedUpdateManyInput>
    /**
     * Filter which ArchivedMessages to update
     */
    where?: ArchivedMessageWhereInput
    /**
     * Limit how many ArchivedMessages to update.
     */
    limit?: number
  }

  /**
   * ArchivedMessage upsert
   */
  export type ArchivedMessageUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedMessage
     */
    select?: ArchivedMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedMessage
     */
    omit?: ArchivedMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedMessageInclude<ExtArgs> | null
    /**
     * The filter to search for the ArchivedMessage to update in case it exists.
     */
    where: ArchivedMessageWhereUniqueInput
    /**
     * In case the ArchivedMessage found by the `where` argument doesn't exist, create a new ArchivedMessage with this data.
     */
    create: XOR<ArchivedMessageCreateInput, ArchivedMessageUncheckedCreateInput>
    /**
     * In case the ArchivedMessage was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ArchivedMessageUpdateInput, ArchivedMessageUncheckedUpdateInput>
  }

  /**
   * ArchivedMessage delete
   */
  export type ArchivedMessageDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedMessage
     */
    select?: ArchivedMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedMessage
     */
    omit?: ArchivedMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedMessageInclude<ExtArgs> | null
    /**
     * Filter which ArchivedMessage to delete.
     */
    where: ArchivedMessageWhereUniqueInput
  }

  /**
   * ArchivedMessage deleteMany
   */
  export type ArchivedMessageDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ArchivedMessages to delete
     */
    where?: ArchivedMessageWhereInput
    /**
     * Limit how many ArchivedMessages to delete.
     */
    limit?: number
  }

  /**
   * ArchivedMessage.deletionLogs
   */
  export type ArchivedMessage$deletionLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchiveDeletionLog
     */
    select?: ArchiveDeletionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchiveDeletionLog
     */
    omit?: ArchiveDeletionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchiveDeletionLogInclude<ExtArgs> | null
    where?: ArchiveDeletionLogWhereInput
    orderBy?: ArchiveDeletionLogOrderByWithRelationInput | ArchiveDeletionLogOrderByWithRelationInput[]
    cursor?: ArchiveDeletionLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ArchiveDeletionLogScalarFieldEnum | ArchiveDeletionLogScalarFieldEnum[]
  }

  /**
   * ArchivedMessage without action
   */
  export type ArchivedMessageDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedMessage
     */
    select?: ArchivedMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedMessage
     */
    omit?: ArchivedMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedMessageInclude<ExtArgs> | null
  }


  /**
   * Model ArchiveDeletionLog
   */

  export type AggregateArchiveDeletionLog = {
    _count: ArchiveDeletionLogCountAggregateOutputType | null
    _avg: ArchiveDeletionLogAvgAggregateOutputType | null
    _sum: ArchiveDeletionLogSumAggregateOutputType | null
    _min: ArchiveDeletionLogMinAggregateOutputType | null
    _max: ArchiveDeletionLogMaxAggregateOutputType | null
  }

  export type ArchiveDeletionLogAvgAggregateOutputType = {
    id: number | null
    archivedConversationId: number | null
    archivedMessageId: number | null
    requestedBy: number | null
  }

  export type ArchiveDeletionLogSumAggregateOutputType = {
    id: bigint | null
    archivedConversationId: bigint | null
    archivedMessageId: bigint | null
    requestedBy: number | null
  }

  export type ArchiveDeletionLogMinAggregateOutputType = {
    id: bigint | null
    archivedConversationId: bigint | null
    archivedMessageId: bigint | null
    requestedBy: number | null
    deletionType: string | null
    deletedAt: Date | null
  }

  export type ArchiveDeletionLogMaxAggregateOutputType = {
    id: bigint | null
    archivedConversationId: bigint | null
    archivedMessageId: bigint | null
    requestedBy: number | null
    deletionType: string | null
    deletedAt: Date | null
  }

  export type ArchiveDeletionLogCountAggregateOutputType = {
    id: number
    archivedConversationId: number
    archivedMessageId: number
    requestedBy: number
    deletionType: number
    deletedAt: number
    _all: number
  }


  export type ArchiveDeletionLogAvgAggregateInputType = {
    id?: true
    archivedConversationId?: true
    archivedMessageId?: true
    requestedBy?: true
  }

  export type ArchiveDeletionLogSumAggregateInputType = {
    id?: true
    archivedConversationId?: true
    archivedMessageId?: true
    requestedBy?: true
  }

  export type ArchiveDeletionLogMinAggregateInputType = {
    id?: true
    archivedConversationId?: true
    archivedMessageId?: true
    requestedBy?: true
    deletionType?: true
    deletedAt?: true
  }

  export type ArchiveDeletionLogMaxAggregateInputType = {
    id?: true
    archivedConversationId?: true
    archivedMessageId?: true
    requestedBy?: true
    deletionType?: true
    deletedAt?: true
  }

  export type ArchiveDeletionLogCountAggregateInputType = {
    id?: true
    archivedConversationId?: true
    archivedMessageId?: true
    requestedBy?: true
    deletionType?: true
    deletedAt?: true
    _all?: true
  }

  export type ArchiveDeletionLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ArchiveDeletionLog to aggregate.
     */
    where?: ArchiveDeletionLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArchiveDeletionLogs to fetch.
     */
    orderBy?: ArchiveDeletionLogOrderByWithRelationInput | ArchiveDeletionLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ArchiveDeletionLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArchiveDeletionLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArchiveDeletionLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ArchiveDeletionLogs
    **/
    _count?: true | ArchiveDeletionLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ArchiveDeletionLogAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ArchiveDeletionLogSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ArchiveDeletionLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ArchiveDeletionLogMaxAggregateInputType
  }

  export type GetArchiveDeletionLogAggregateType<T extends ArchiveDeletionLogAggregateArgs> = {
        [P in keyof T & keyof AggregateArchiveDeletionLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateArchiveDeletionLog[P]>
      : GetScalarType<T[P], AggregateArchiveDeletionLog[P]>
  }




  export type ArchiveDeletionLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArchiveDeletionLogWhereInput
    orderBy?: ArchiveDeletionLogOrderByWithAggregationInput | ArchiveDeletionLogOrderByWithAggregationInput[]
    by: ArchiveDeletionLogScalarFieldEnum[] | ArchiveDeletionLogScalarFieldEnum
    having?: ArchiveDeletionLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ArchiveDeletionLogCountAggregateInputType | true
    _avg?: ArchiveDeletionLogAvgAggregateInputType
    _sum?: ArchiveDeletionLogSumAggregateInputType
    _min?: ArchiveDeletionLogMinAggregateInputType
    _max?: ArchiveDeletionLogMaxAggregateInputType
  }

  export type ArchiveDeletionLogGroupByOutputType = {
    id: bigint
    archivedConversationId: bigint
    archivedMessageId: bigint | null
    requestedBy: number
    deletionType: string
    deletedAt: Date
    _count: ArchiveDeletionLogCountAggregateOutputType | null
    _avg: ArchiveDeletionLogAvgAggregateOutputType | null
    _sum: ArchiveDeletionLogSumAggregateOutputType | null
    _min: ArchiveDeletionLogMinAggregateOutputType | null
    _max: ArchiveDeletionLogMaxAggregateOutputType | null
  }

  type GetArchiveDeletionLogGroupByPayload<T extends ArchiveDeletionLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ArchiveDeletionLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ArchiveDeletionLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ArchiveDeletionLogGroupByOutputType[P]>
            : GetScalarType<T[P], ArchiveDeletionLogGroupByOutputType[P]>
        }
      >
    >


  export type ArchiveDeletionLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    archivedConversationId?: boolean
    archivedMessageId?: boolean
    requestedBy?: boolean
    deletionType?: boolean
    deletedAt?: boolean
    conversation?: boolean | ArchivedConversationDefaultArgs<ExtArgs>
    message?: boolean | ArchiveDeletionLog$messageArgs<ExtArgs>
  }, ExtArgs["result"]["archiveDeletionLog"]>



  export type ArchiveDeletionLogSelectScalar = {
    id?: boolean
    archivedConversationId?: boolean
    archivedMessageId?: boolean
    requestedBy?: boolean
    deletionType?: boolean
    deletedAt?: boolean
  }

  export type ArchiveDeletionLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "archivedConversationId" | "archivedMessageId" | "requestedBy" | "deletionType" | "deletedAt", ExtArgs["result"]["archiveDeletionLog"]>
  export type ArchiveDeletionLogInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    conversation?: boolean | ArchivedConversationDefaultArgs<ExtArgs>
    message?: boolean | ArchiveDeletionLog$messageArgs<ExtArgs>
  }

  export type $ArchiveDeletionLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ArchiveDeletionLog"
    objects: {
      conversation: Prisma.$ArchivedConversationPayload<ExtArgs>
      message: Prisma.$ArchivedMessagePayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: bigint
      archivedConversationId: bigint
      archivedMessageId: bigint | null
      requestedBy: number
      deletionType: string
      deletedAt: Date
    }, ExtArgs["result"]["archiveDeletionLog"]>
    composites: {}
  }

  type ArchiveDeletionLogGetPayload<S extends boolean | null | undefined | ArchiveDeletionLogDefaultArgs> = $Result.GetResult<Prisma.$ArchiveDeletionLogPayload, S>

  type ArchiveDeletionLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ArchiveDeletionLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ArchiveDeletionLogCountAggregateInputType | true
    }

  export interface ArchiveDeletionLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ArchiveDeletionLog'], meta: { name: 'ArchiveDeletionLog' } }
    /**
     * Find zero or one ArchiveDeletionLog that matches the filter.
     * @param {ArchiveDeletionLogFindUniqueArgs} args - Arguments to find a ArchiveDeletionLog
     * @example
     * // Get one ArchiveDeletionLog
     * const archiveDeletionLog = await prisma.archiveDeletionLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ArchiveDeletionLogFindUniqueArgs>(args: SelectSubset<T, ArchiveDeletionLogFindUniqueArgs<ExtArgs>>): Prisma__ArchiveDeletionLogClient<$Result.GetResult<Prisma.$ArchiveDeletionLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ArchiveDeletionLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ArchiveDeletionLogFindUniqueOrThrowArgs} args - Arguments to find a ArchiveDeletionLog
     * @example
     * // Get one ArchiveDeletionLog
     * const archiveDeletionLog = await prisma.archiveDeletionLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ArchiveDeletionLogFindUniqueOrThrowArgs>(args: SelectSubset<T, ArchiveDeletionLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ArchiveDeletionLogClient<$Result.GetResult<Prisma.$ArchiveDeletionLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ArchiveDeletionLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchiveDeletionLogFindFirstArgs} args - Arguments to find a ArchiveDeletionLog
     * @example
     * // Get one ArchiveDeletionLog
     * const archiveDeletionLog = await prisma.archiveDeletionLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ArchiveDeletionLogFindFirstArgs>(args?: SelectSubset<T, ArchiveDeletionLogFindFirstArgs<ExtArgs>>): Prisma__ArchiveDeletionLogClient<$Result.GetResult<Prisma.$ArchiveDeletionLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ArchiveDeletionLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchiveDeletionLogFindFirstOrThrowArgs} args - Arguments to find a ArchiveDeletionLog
     * @example
     * // Get one ArchiveDeletionLog
     * const archiveDeletionLog = await prisma.archiveDeletionLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ArchiveDeletionLogFindFirstOrThrowArgs>(args?: SelectSubset<T, ArchiveDeletionLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__ArchiveDeletionLogClient<$Result.GetResult<Prisma.$ArchiveDeletionLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ArchiveDeletionLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchiveDeletionLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ArchiveDeletionLogs
     * const archiveDeletionLogs = await prisma.archiveDeletionLog.findMany()
     * 
     * // Get first 10 ArchiveDeletionLogs
     * const archiveDeletionLogs = await prisma.archiveDeletionLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const archiveDeletionLogWithIdOnly = await prisma.archiveDeletionLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ArchiveDeletionLogFindManyArgs>(args?: SelectSubset<T, ArchiveDeletionLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArchiveDeletionLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ArchiveDeletionLog.
     * @param {ArchiveDeletionLogCreateArgs} args - Arguments to create a ArchiveDeletionLog.
     * @example
     * // Create one ArchiveDeletionLog
     * const ArchiveDeletionLog = await prisma.archiveDeletionLog.create({
     *   data: {
     *     // ... data to create a ArchiveDeletionLog
     *   }
     * })
     * 
     */
    create<T extends ArchiveDeletionLogCreateArgs>(args: SelectSubset<T, ArchiveDeletionLogCreateArgs<ExtArgs>>): Prisma__ArchiveDeletionLogClient<$Result.GetResult<Prisma.$ArchiveDeletionLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ArchiveDeletionLogs.
     * @param {ArchiveDeletionLogCreateManyArgs} args - Arguments to create many ArchiveDeletionLogs.
     * @example
     * // Create many ArchiveDeletionLogs
     * const archiveDeletionLog = await prisma.archiveDeletionLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ArchiveDeletionLogCreateManyArgs>(args?: SelectSubset<T, ArchiveDeletionLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a ArchiveDeletionLog.
     * @param {ArchiveDeletionLogDeleteArgs} args - Arguments to delete one ArchiveDeletionLog.
     * @example
     * // Delete one ArchiveDeletionLog
     * const ArchiveDeletionLog = await prisma.archiveDeletionLog.delete({
     *   where: {
     *     // ... filter to delete one ArchiveDeletionLog
     *   }
     * })
     * 
     */
    delete<T extends ArchiveDeletionLogDeleteArgs>(args: SelectSubset<T, ArchiveDeletionLogDeleteArgs<ExtArgs>>): Prisma__ArchiveDeletionLogClient<$Result.GetResult<Prisma.$ArchiveDeletionLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ArchiveDeletionLog.
     * @param {ArchiveDeletionLogUpdateArgs} args - Arguments to update one ArchiveDeletionLog.
     * @example
     * // Update one ArchiveDeletionLog
     * const archiveDeletionLog = await prisma.archiveDeletionLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ArchiveDeletionLogUpdateArgs>(args: SelectSubset<T, ArchiveDeletionLogUpdateArgs<ExtArgs>>): Prisma__ArchiveDeletionLogClient<$Result.GetResult<Prisma.$ArchiveDeletionLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ArchiveDeletionLogs.
     * @param {ArchiveDeletionLogDeleteManyArgs} args - Arguments to filter ArchiveDeletionLogs to delete.
     * @example
     * // Delete a few ArchiveDeletionLogs
     * const { count } = await prisma.archiveDeletionLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ArchiveDeletionLogDeleteManyArgs>(args?: SelectSubset<T, ArchiveDeletionLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ArchiveDeletionLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchiveDeletionLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ArchiveDeletionLogs
     * const archiveDeletionLog = await prisma.archiveDeletionLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ArchiveDeletionLogUpdateManyArgs>(args: SelectSubset<T, ArchiveDeletionLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ArchiveDeletionLog.
     * @param {ArchiveDeletionLogUpsertArgs} args - Arguments to update or create a ArchiveDeletionLog.
     * @example
     * // Update or create a ArchiveDeletionLog
     * const archiveDeletionLog = await prisma.archiveDeletionLog.upsert({
     *   create: {
     *     // ... data to create a ArchiveDeletionLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ArchiveDeletionLog we want to update
     *   }
     * })
     */
    upsert<T extends ArchiveDeletionLogUpsertArgs>(args: SelectSubset<T, ArchiveDeletionLogUpsertArgs<ExtArgs>>): Prisma__ArchiveDeletionLogClient<$Result.GetResult<Prisma.$ArchiveDeletionLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ArchiveDeletionLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchiveDeletionLogCountArgs} args - Arguments to filter ArchiveDeletionLogs to count.
     * @example
     * // Count the number of ArchiveDeletionLogs
     * const count = await prisma.archiveDeletionLog.count({
     *   where: {
     *     // ... the filter for the ArchiveDeletionLogs we want to count
     *   }
     * })
    **/
    count<T extends ArchiveDeletionLogCountArgs>(
      args?: Subset<T, ArchiveDeletionLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ArchiveDeletionLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ArchiveDeletionLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchiveDeletionLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ArchiveDeletionLogAggregateArgs>(args: Subset<T, ArchiveDeletionLogAggregateArgs>): Prisma.PrismaPromise<GetArchiveDeletionLogAggregateType<T>>

    /**
     * Group by ArchiveDeletionLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchiveDeletionLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ArchiveDeletionLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ArchiveDeletionLogGroupByArgs['orderBy'] }
        : { orderBy?: ArchiveDeletionLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ArchiveDeletionLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetArchiveDeletionLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ArchiveDeletionLog model
   */
  readonly fields: ArchiveDeletionLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ArchiveDeletionLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ArchiveDeletionLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    conversation<T extends ArchivedConversationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ArchivedConversationDefaultArgs<ExtArgs>>): Prisma__ArchivedConversationClient<$Result.GetResult<Prisma.$ArchivedConversationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    message<T extends ArchiveDeletionLog$messageArgs<ExtArgs> = {}>(args?: Subset<T, ArchiveDeletionLog$messageArgs<ExtArgs>>): Prisma__ArchivedMessageClient<$Result.GetResult<Prisma.$ArchivedMessagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ArchiveDeletionLog model
   */
  interface ArchiveDeletionLogFieldRefs {
    readonly id: FieldRef<"ArchiveDeletionLog", 'BigInt'>
    readonly archivedConversationId: FieldRef<"ArchiveDeletionLog", 'BigInt'>
    readonly archivedMessageId: FieldRef<"ArchiveDeletionLog", 'BigInt'>
    readonly requestedBy: FieldRef<"ArchiveDeletionLog", 'Int'>
    readonly deletionType: FieldRef<"ArchiveDeletionLog", 'String'>
    readonly deletedAt: FieldRef<"ArchiveDeletionLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ArchiveDeletionLog findUnique
   */
  export type ArchiveDeletionLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchiveDeletionLog
     */
    select?: ArchiveDeletionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchiveDeletionLog
     */
    omit?: ArchiveDeletionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchiveDeletionLogInclude<ExtArgs> | null
    /**
     * Filter, which ArchiveDeletionLog to fetch.
     */
    where: ArchiveDeletionLogWhereUniqueInput
  }

  /**
   * ArchiveDeletionLog findUniqueOrThrow
   */
  export type ArchiveDeletionLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchiveDeletionLog
     */
    select?: ArchiveDeletionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchiveDeletionLog
     */
    omit?: ArchiveDeletionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchiveDeletionLogInclude<ExtArgs> | null
    /**
     * Filter, which ArchiveDeletionLog to fetch.
     */
    where: ArchiveDeletionLogWhereUniqueInput
  }

  /**
   * ArchiveDeletionLog findFirst
   */
  export type ArchiveDeletionLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchiveDeletionLog
     */
    select?: ArchiveDeletionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchiveDeletionLog
     */
    omit?: ArchiveDeletionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchiveDeletionLogInclude<ExtArgs> | null
    /**
     * Filter, which ArchiveDeletionLog to fetch.
     */
    where?: ArchiveDeletionLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArchiveDeletionLogs to fetch.
     */
    orderBy?: ArchiveDeletionLogOrderByWithRelationInput | ArchiveDeletionLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ArchiveDeletionLogs.
     */
    cursor?: ArchiveDeletionLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArchiveDeletionLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArchiveDeletionLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ArchiveDeletionLogs.
     */
    distinct?: ArchiveDeletionLogScalarFieldEnum | ArchiveDeletionLogScalarFieldEnum[]
  }

  /**
   * ArchiveDeletionLog findFirstOrThrow
   */
  export type ArchiveDeletionLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchiveDeletionLog
     */
    select?: ArchiveDeletionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchiveDeletionLog
     */
    omit?: ArchiveDeletionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchiveDeletionLogInclude<ExtArgs> | null
    /**
     * Filter, which ArchiveDeletionLog to fetch.
     */
    where?: ArchiveDeletionLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArchiveDeletionLogs to fetch.
     */
    orderBy?: ArchiveDeletionLogOrderByWithRelationInput | ArchiveDeletionLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ArchiveDeletionLogs.
     */
    cursor?: ArchiveDeletionLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArchiveDeletionLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArchiveDeletionLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ArchiveDeletionLogs.
     */
    distinct?: ArchiveDeletionLogScalarFieldEnum | ArchiveDeletionLogScalarFieldEnum[]
  }

  /**
   * ArchiveDeletionLog findMany
   */
  export type ArchiveDeletionLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchiveDeletionLog
     */
    select?: ArchiveDeletionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchiveDeletionLog
     */
    omit?: ArchiveDeletionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchiveDeletionLogInclude<ExtArgs> | null
    /**
     * Filter, which ArchiveDeletionLogs to fetch.
     */
    where?: ArchiveDeletionLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArchiveDeletionLogs to fetch.
     */
    orderBy?: ArchiveDeletionLogOrderByWithRelationInput | ArchiveDeletionLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ArchiveDeletionLogs.
     */
    cursor?: ArchiveDeletionLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArchiveDeletionLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArchiveDeletionLogs.
     */
    skip?: number
    distinct?: ArchiveDeletionLogScalarFieldEnum | ArchiveDeletionLogScalarFieldEnum[]
  }

  /**
   * ArchiveDeletionLog create
   */
  export type ArchiveDeletionLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchiveDeletionLog
     */
    select?: ArchiveDeletionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchiveDeletionLog
     */
    omit?: ArchiveDeletionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchiveDeletionLogInclude<ExtArgs> | null
    /**
     * The data needed to create a ArchiveDeletionLog.
     */
    data: XOR<ArchiveDeletionLogCreateInput, ArchiveDeletionLogUncheckedCreateInput>
  }

  /**
   * ArchiveDeletionLog createMany
   */
  export type ArchiveDeletionLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ArchiveDeletionLogs.
     */
    data: ArchiveDeletionLogCreateManyInput | ArchiveDeletionLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ArchiveDeletionLog update
   */
  export type ArchiveDeletionLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchiveDeletionLog
     */
    select?: ArchiveDeletionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchiveDeletionLog
     */
    omit?: ArchiveDeletionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchiveDeletionLogInclude<ExtArgs> | null
    /**
     * The data needed to update a ArchiveDeletionLog.
     */
    data: XOR<ArchiveDeletionLogUpdateInput, ArchiveDeletionLogUncheckedUpdateInput>
    /**
     * Choose, which ArchiveDeletionLog to update.
     */
    where: ArchiveDeletionLogWhereUniqueInput
  }

  /**
   * ArchiveDeletionLog updateMany
   */
  export type ArchiveDeletionLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ArchiveDeletionLogs.
     */
    data: XOR<ArchiveDeletionLogUpdateManyMutationInput, ArchiveDeletionLogUncheckedUpdateManyInput>
    /**
     * Filter which ArchiveDeletionLogs to update
     */
    where?: ArchiveDeletionLogWhereInput
    /**
     * Limit how many ArchiveDeletionLogs to update.
     */
    limit?: number
  }

  /**
   * ArchiveDeletionLog upsert
   */
  export type ArchiveDeletionLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchiveDeletionLog
     */
    select?: ArchiveDeletionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchiveDeletionLog
     */
    omit?: ArchiveDeletionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchiveDeletionLogInclude<ExtArgs> | null
    /**
     * The filter to search for the ArchiveDeletionLog to update in case it exists.
     */
    where: ArchiveDeletionLogWhereUniqueInput
    /**
     * In case the ArchiveDeletionLog found by the `where` argument doesn't exist, create a new ArchiveDeletionLog with this data.
     */
    create: XOR<ArchiveDeletionLogCreateInput, ArchiveDeletionLogUncheckedCreateInput>
    /**
     * In case the ArchiveDeletionLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ArchiveDeletionLogUpdateInput, ArchiveDeletionLogUncheckedUpdateInput>
  }

  /**
   * ArchiveDeletionLog delete
   */
  export type ArchiveDeletionLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchiveDeletionLog
     */
    select?: ArchiveDeletionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchiveDeletionLog
     */
    omit?: ArchiveDeletionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchiveDeletionLogInclude<ExtArgs> | null
    /**
     * Filter which ArchiveDeletionLog to delete.
     */
    where: ArchiveDeletionLogWhereUniqueInput
  }

  /**
   * ArchiveDeletionLog deleteMany
   */
  export type ArchiveDeletionLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ArchiveDeletionLogs to delete
     */
    where?: ArchiveDeletionLogWhereInput
    /**
     * Limit how many ArchiveDeletionLogs to delete.
     */
    limit?: number
  }

  /**
   * ArchiveDeletionLog.message
   */
  export type ArchiveDeletionLog$messageArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedMessage
     */
    select?: ArchivedMessageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedMessage
     */
    omit?: ArchivedMessageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchivedMessageInclude<ExtArgs> | null
    where?: ArchivedMessageWhereInput
  }

  /**
   * ArchiveDeletionLog without action
   */
  export type ArchiveDeletionLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchiveDeletionLog
     */
    select?: ArchiveDeletionLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchiveDeletionLog
     */
    omit?: ArchiveDeletionLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ArchiveDeletionLogInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const ArchivedConversationScalarFieldEnum: {
    id: 'id',
    operationalConversationId: 'operationalConversationId',
    userOneId: 'userOneId',
    userTwoId: 'userTwoId',
    userOneName: 'userOneName',
    userTwoName: 'userTwoName',
    createdAt: 'createdAt'
  };

  export type ArchivedConversationScalarFieldEnum = (typeof ArchivedConversationScalarFieldEnum)[keyof typeof ArchivedConversationScalarFieldEnum]


  export const ArchivedMessageScalarFieldEnum: {
    id: 'id',
    archivedConversationId: 'archivedConversationId',
    operationalMessageId: 'operationalMessageId',
    senderId: 'senderId',
    receiverId: 'receiverId',
    senderName: 'senderName',
    receiverName: 'receiverName',
    content: 'content',
    messageType: 'messageType',
    sharedPostId: 'sharedPostId',
    createdAt: 'createdAt'
  };

  export type ArchivedMessageScalarFieldEnum = (typeof ArchivedMessageScalarFieldEnum)[keyof typeof ArchivedMessageScalarFieldEnum]


  export const ArchiveDeletionLogScalarFieldEnum: {
    id: 'id',
    archivedConversationId: 'archivedConversationId',
    archivedMessageId: 'archivedMessageId',
    requestedBy: 'requestedBy',
    deletionType: 'deletionType',
    deletedAt: 'deletedAt'
  };

  export type ArchiveDeletionLogScalarFieldEnum = (typeof ArchiveDeletionLogScalarFieldEnum)[keyof typeof ArchiveDeletionLogScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const ArchivedConversationOrderByRelevanceFieldEnum: {
    userOneName: 'userOneName',
    userTwoName: 'userTwoName'
  };

  export type ArchivedConversationOrderByRelevanceFieldEnum = (typeof ArchivedConversationOrderByRelevanceFieldEnum)[keyof typeof ArchivedConversationOrderByRelevanceFieldEnum]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const ArchivedMessageOrderByRelevanceFieldEnum: {
    senderName: 'senderName',
    receiverName: 'receiverName',
    content: 'content',
    messageType: 'messageType'
  };

  export type ArchivedMessageOrderByRelevanceFieldEnum = (typeof ArchivedMessageOrderByRelevanceFieldEnum)[keyof typeof ArchivedMessageOrderByRelevanceFieldEnum]


  export const ArchiveDeletionLogOrderByRelevanceFieldEnum: {
    deletionType: 'deletionType'
  };

  export type ArchiveDeletionLogOrderByRelevanceFieldEnum = (typeof ArchiveDeletionLogOrderByRelevanceFieldEnum)[keyof typeof ArchiveDeletionLogOrderByRelevanceFieldEnum]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type ArchivedConversationWhereInput = {
    AND?: ArchivedConversationWhereInput | ArchivedConversationWhereInput[]
    OR?: ArchivedConversationWhereInput[]
    NOT?: ArchivedConversationWhereInput | ArchivedConversationWhereInput[]
    id?: BigIntFilter<"ArchivedConversation"> | bigint | number
    operationalConversationId?: BigIntFilter<"ArchivedConversation"> | bigint | number
    userOneId?: IntFilter<"ArchivedConversation"> | number
    userTwoId?: IntFilter<"ArchivedConversation"> | number
    userOneName?: StringFilter<"ArchivedConversation"> | string
    userTwoName?: StringFilter<"ArchivedConversation"> | string
    createdAt?: DateTimeFilter<"ArchivedConversation"> | Date | string
    messages?: ArchivedMessageListRelationFilter
    deletionLogs?: ArchiveDeletionLogListRelationFilter
  }

  export type ArchivedConversationOrderByWithRelationInput = {
    id?: SortOrder
    operationalConversationId?: SortOrder
    userOneId?: SortOrder
    userTwoId?: SortOrder
    userOneName?: SortOrder
    userTwoName?: SortOrder
    createdAt?: SortOrder
    messages?: ArchivedMessageOrderByRelationAggregateInput
    deletionLogs?: ArchiveDeletionLogOrderByRelationAggregateInput
    _relevance?: ArchivedConversationOrderByRelevanceInput
  }

  export type ArchivedConversationWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    operationalConversationId?: bigint | number
    AND?: ArchivedConversationWhereInput | ArchivedConversationWhereInput[]
    OR?: ArchivedConversationWhereInput[]
    NOT?: ArchivedConversationWhereInput | ArchivedConversationWhereInput[]
    userOneId?: IntFilter<"ArchivedConversation"> | number
    userTwoId?: IntFilter<"ArchivedConversation"> | number
    userOneName?: StringFilter<"ArchivedConversation"> | string
    userTwoName?: StringFilter<"ArchivedConversation"> | string
    createdAt?: DateTimeFilter<"ArchivedConversation"> | Date | string
    messages?: ArchivedMessageListRelationFilter
    deletionLogs?: ArchiveDeletionLogListRelationFilter
  }, "id" | "operationalConversationId">

  export type ArchivedConversationOrderByWithAggregationInput = {
    id?: SortOrder
    operationalConversationId?: SortOrder
    userOneId?: SortOrder
    userTwoId?: SortOrder
    userOneName?: SortOrder
    userTwoName?: SortOrder
    createdAt?: SortOrder
    _count?: ArchivedConversationCountOrderByAggregateInput
    _avg?: ArchivedConversationAvgOrderByAggregateInput
    _max?: ArchivedConversationMaxOrderByAggregateInput
    _min?: ArchivedConversationMinOrderByAggregateInput
    _sum?: ArchivedConversationSumOrderByAggregateInput
  }

  export type ArchivedConversationScalarWhereWithAggregatesInput = {
    AND?: ArchivedConversationScalarWhereWithAggregatesInput | ArchivedConversationScalarWhereWithAggregatesInput[]
    OR?: ArchivedConversationScalarWhereWithAggregatesInput[]
    NOT?: ArchivedConversationScalarWhereWithAggregatesInput | ArchivedConversationScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"ArchivedConversation"> | bigint | number
    operationalConversationId?: BigIntWithAggregatesFilter<"ArchivedConversation"> | bigint | number
    userOneId?: IntWithAggregatesFilter<"ArchivedConversation"> | number
    userTwoId?: IntWithAggregatesFilter<"ArchivedConversation"> | number
    userOneName?: StringWithAggregatesFilter<"ArchivedConversation"> | string
    userTwoName?: StringWithAggregatesFilter<"ArchivedConversation"> | string
    createdAt?: DateTimeWithAggregatesFilter<"ArchivedConversation"> | Date | string
  }

  export type ArchivedMessageWhereInput = {
    AND?: ArchivedMessageWhereInput | ArchivedMessageWhereInput[]
    OR?: ArchivedMessageWhereInput[]
    NOT?: ArchivedMessageWhereInput | ArchivedMessageWhereInput[]
    id?: BigIntFilter<"ArchivedMessage"> | bigint | number
    archivedConversationId?: BigIntFilter<"ArchivedMessage"> | bigint | number
    operationalMessageId?: BigIntFilter<"ArchivedMessage"> | bigint | number
    senderId?: IntFilter<"ArchivedMessage"> | number
    receiverId?: IntFilter<"ArchivedMessage"> | number
    senderName?: StringFilter<"ArchivedMessage"> | string
    receiverName?: StringFilter<"ArchivedMessage"> | string
    content?: StringFilter<"ArchivedMessage"> | string
    messageType?: StringFilter<"ArchivedMessage"> | string
    sharedPostId?: IntNullableFilter<"ArchivedMessage"> | number | null
    createdAt?: DateTimeFilter<"ArchivedMessage"> | Date | string
    conversation?: XOR<ArchivedConversationScalarRelationFilter, ArchivedConversationWhereInput>
    deletionLogs?: ArchiveDeletionLogListRelationFilter
  }

  export type ArchivedMessageOrderByWithRelationInput = {
    id?: SortOrder
    archivedConversationId?: SortOrder
    operationalMessageId?: SortOrder
    senderId?: SortOrder
    receiverId?: SortOrder
    senderName?: SortOrder
    receiverName?: SortOrder
    content?: SortOrder
    messageType?: SortOrder
    sharedPostId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    conversation?: ArchivedConversationOrderByWithRelationInput
    deletionLogs?: ArchiveDeletionLogOrderByRelationAggregateInput
    _relevance?: ArchivedMessageOrderByRelevanceInput
  }

  export type ArchivedMessageWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    operationalMessageId?: bigint | number
    AND?: ArchivedMessageWhereInput | ArchivedMessageWhereInput[]
    OR?: ArchivedMessageWhereInput[]
    NOT?: ArchivedMessageWhereInput | ArchivedMessageWhereInput[]
    archivedConversationId?: BigIntFilter<"ArchivedMessage"> | bigint | number
    senderId?: IntFilter<"ArchivedMessage"> | number
    receiverId?: IntFilter<"ArchivedMessage"> | number
    senderName?: StringFilter<"ArchivedMessage"> | string
    receiverName?: StringFilter<"ArchivedMessage"> | string
    content?: StringFilter<"ArchivedMessage"> | string
    messageType?: StringFilter<"ArchivedMessage"> | string
    sharedPostId?: IntNullableFilter<"ArchivedMessage"> | number | null
    createdAt?: DateTimeFilter<"ArchivedMessage"> | Date | string
    conversation?: XOR<ArchivedConversationScalarRelationFilter, ArchivedConversationWhereInput>
    deletionLogs?: ArchiveDeletionLogListRelationFilter
  }, "id" | "operationalMessageId">

  export type ArchivedMessageOrderByWithAggregationInput = {
    id?: SortOrder
    archivedConversationId?: SortOrder
    operationalMessageId?: SortOrder
    senderId?: SortOrder
    receiverId?: SortOrder
    senderName?: SortOrder
    receiverName?: SortOrder
    content?: SortOrder
    messageType?: SortOrder
    sharedPostId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: ArchivedMessageCountOrderByAggregateInput
    _avg?: ArchivedMessageAvgOrderByAggregateInput
    _max?: ArchivedMessageMaxOrderByAggregateInput
    _min?: ArchivedMessageMinOrderByAggregateInput
    _sum?: ArchivedMessageSumOrderByAggregateInput
  }

  export type ArchivedMessageScalarWhereWithAggregatesInput = {
    AND?: ArchivedMessageScalarWhereWithAggregatesInput | ArchivedMessageScalarWhereWithAggregatesInput[]
    OR?: ArchivedMessageScalarWhereWithAggregatesInput[]
    NOT?: ArchivedMessageScalarWhereWithAggregatesInput | ArchivedMessageScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"ArchivedMessage"> | bigint | number
    archivedConversationId?: BigIntWithAggregatesFilter<"ArchivedMessage"> | bigint | number
    operationalMessageId?: BigIntWithAggregatesFilter<"ArchivedMessage"> | bigint | number
    senderId?: IntWithAggregatesFilter<"ArchivedMessage"> | number
    receiverId?: IntWithAggregatesFilter<"ArchivedMessage"> | number
    senderName?: StringWithAggregatesFilter<"ArchivedMessage"> | string
    receiverName?: StringWithAggregatesFilter<"ArchivedMessage"> | string
    content?: StringWithAggregatesFilter<"ArchivedMessage"> | string
    messageType?: StringWithAggregatesFilter<"ArchivedMessage"> | string
    sharedPostId?: IntNullableWithAggregatesFilter<"ArchivedMessage"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"ArchivedMessage"> | Date | string
  }

  export type ArchiveDeletionLogWhereInput = {
    AND?: ArchiveDeletionLogWhereInput | ArchiveDeletionLogWhereInput[]
    OR?: ArchiveDeletionLogWhereInput[]
    NOT?: ArchiveDeletionLogWhereInput | ArchiveDeletionLogWhereInput[]
    id?: BigIntFilter<"ArchiveDeletionLog"> | bigint | number
    archivedConversationId?: BigIntFilter<"ArchiveDeletionLog"> | bigint | number
    archivedMessageId?: BigIntNullableFilter<"ArchiveDeletionLog"> | bigint | number | null
    requestedBy?: IntFilter<"ArchiveDeletionLog"> | number
    deletionType?: StringFilter<"ArchiveDeletionLog"> | string
    deletedAt?: DateTimeFilter<"ArchiveDeletionLog"> | Date | string
    conversation?: XOR<ArchivedConversationScalarRelationFilter, ArchivedConversationWhereInput>
    message?: XOR<ArchivedMessageNullableScalarRelationFilter, ArchivedMessageWhereInput> | null
  }

  export type ArchiveDeletionLogOrderByWithRelationInput = {
    id?: SortOrder
    archivedConversationId?: SortOrder
    archivedMessageId?: SortOrderInput | SortOrder
    requestedBy?: SortOrder
    deletionType?: SortOrder
    deletedAt?: SortOrder
    conversation?: ArchivedConversationOrderByWithRelationInput
    message?: ArchivedMessageOrderByWithRelationInput
    _relevance?: ArchiveDeletionLogOrderByRelevanceInput
  }

  export type ArchiveDeletionLogWhereUniqueInput = Prisma.AtLeast<{
    id?: bigint | number
    AND?: ArchiveDeletionLogWhereInput | ArchiveDeletionLogWhereInput[]
    OR?: ArchiveDeletionLogWhereInput[]
    NOT?: ArchiveDeletionLogWhereInput | ArchiveDeletionLogWhereInput[]
    archivedConversationId?: BigIntFilter<"ArchiveDeletionLog"> | bigint | number
    archivedMessageId?: BigIntNullableFilter<"ArchiveDeletionLog"> | bigint | number | null
    requestedBy?: IntFilter<"ArchiveDeletionLog"> | number
    deletionType?: StringFilter<"ArchiveDeletionLog"> | string
    deletedAt?: DateTimeFilter<"ArchiveDeletionLog"> | Date | string
    conversation?: XOR<ArchivedConversationScalarRelationFilter, ArchivedConversationWhereInput>
    message?: XOR<ArchivedMessageNullableScalarRelationFilter, ArchivedMessageWhereInput> | null
  }, "id">

  export type ArchiveDeletionLogOrderByWithAggregationInput = {
    id?: SortOrder
    archivedConversationId?: SortOrder
    archivedMessageId?: SortOrderInput | SortOrder
    requestedBy?: SortOrder
    deletionType?: SortOrder
    deletedAt?: SortOrder
    _count?: ArchiveDeletionLogCountOrderByAggregateInput
    _avg?: ArchiveDeletionLogAvgOrderByAggregateInput
    _max?: ArchiveDeletionLogMaxOrderByAggregateInput
    _min?: ArchiveDeletionLogMinOrderByAggregateInput
    _sum?: ArchiveDeletionLogSumOrderByAggregateInput
  }

  export type ArchiveDeletionLogScalarWhereWithAggregatesInput = {
    AND?: ArchiveDeletionLogScalarWhereWithAggregatesInput | ArchiveDeletionLogScalarWhereWithAggregatesInput[]
    OR?: ArchiveDeletionLogScalarWhereWithAggregatesInput[]
    NOT?: ArchiveDeletionLogScalarWhereWithAggregatesInput | ArchiveDeletionLogScalarWhereWithAggregatesInput[]
    id?: BigIntWithAggregatesFilter<"ArchiveDeletionLog"> | bigint | number
    archivedConversationId?: BigIntWithAggregatesFilter<"ArchiveDeletionLog"> | bigint | number
    archivedMessageId?: BigIntNullableWithAggregatesFilter<"ArchiveDeletionLog"> | bigint | number | null
    requestedBy?: IntWithAggregatesFilter<"ArchiveDeletionLog"> | number
    deletionType?: StringWithAggregatesFilter<"ArchiveDeletionLog"> | string
    deletedAt?: DateTimeWithAggregatesFilter<"ArchiveDeletionLog"> | Date | string
  }

  export type ArchivedConversationCreateInput = {
    id?: bigint | number
    operationalConversationId: bigint | number
    userOneId: number
    userTwoId: number
    userOneName: string
    userTwoName: string
    createdAt?: Date | string
    messages?: ArchivedMessageCreateNestedManyWithoutConversationInput
    deletionLogs?: ArchiveDeletionLogCreateNestedManyWithoutConversationInput
  }

  export type ArchivedConversationUncheckedCreateInput = {
    id?: bigint | number
    operationalConversationId: bigint | number
    userOneId: number
    userTwoId: number
    userOneName: string
    userTwoName: string
    createdAt?: Date | string
    messages?: ArchivedMessageUncheckedCreateNestedManyWithoutConversationInput
    deletionLogs?: ArchiveDeletionLogUncheckedCreateNestedManyWithoutConversationInput
  }

  export type ArchivedConversationUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    operationalConversationId?: BigIntFieldUpdateOperationsInput | bigint | number
    userOneId?: IntFieldUpdateOperationsInput | number
    userTwoId?: IntFieldUpdateOperationsInput | number
    userOneName?: StringFieldUpdateOperationsInput | string
    userTwoName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: ArchivedMessageUpdateManyWithoutConversationNestedInput
    deletionLogs?: ArchiveDeletionLogUpdateManyWithoutConversationNestedInput
  }

  export type ArchivedConversationUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    operationalConversationId?: BigIntFieldUpdateOperationsInput | bigint | number
    userOneId?: IntFieldUpdateOperationsInput | number
    userTwoId?: IntFieldUpdateOperationsInput | number
    userOneName?: StringFieldUpdateOperationsInput | string
    userTwoName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: ArchivedMessageUncheckedUpdateManyWithoutConversationNestedInput
    deletionLogs?: ArchiveDeletionLogUncheckedUpdateManyWithoutConversationNestedInput
  }

  export type ArchivedConversationCreateManyInput = {
    id?: bigint | number
    operationalConversationId: bigint | number
    userOneId: number
    userTwoId: number
    userOneName: string
    userTwoName: string
    createdAt?: Date | string
  }

  export type ArchivedConversationUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    operationalConversationId?: BigIntFieldUpdateOperationsInput | bigint | number
    userOneId?: IntFieldUpdateOperationsInput | number
    userTwoId?: IntFieldUpdateOperationsInput | number
    userOneName?: StringFieldUpdateOperationsInput | string
    userTwoName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArchivedConversationUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    operationalConversationId?: BigIntFieldUpdateOperationsInput | bigint | number
    userOneId?: IntFieldUpdateOperationsInput | number
    userTwoId?: IntFieldUpdateOperationsInput | number
    userOneName?: StringFieldUpdateOperationsInput | string
    userTwoName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArchivedMessageCreateInput = {
    id?: bigint | number
    operationalMessageId: bigint | number
    senderId: number
    receiverId: number
    senderName: string
    receiverName: string
    content: string
    messageType?: string
    sharedPostId?: number | null
    createdAt?: Date | string
    conversation: ArchivedConversationCreateNestedOneWithoutMessagesInput
    deletionLogs?: ArchiveDeletionLogCreateNestedManyWithoutMessageInput
  }

  export type ArchivedMessageUncheckedCreateInput = {
    id?: bigint | number
    archivedConversationId: bigint | number
    operationalMessageId: bigint | number
    senderId: number
    receiverId: number
    senderName: string
    receiverName: string
    content: string
    messageType?: string
    sharedPostId?: number | null
    createdAt?: Date | string
    deletionLogs?: ArchiveDeletionLogUncheckedCreateNestedManyWithoutMessageInput
  }

  export type ArchivedMessageUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    operationalMessageId?: BigIntFieldUpdateOperationsInput | bigint | number
    senderId?: IntFieldUpdateOperationsInput | number
    receiverId?: IntFieldUpdateOperationsInput | number
    senderName?: StringFieldUpdateOperationsInput | string
    receiverName?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    messageType?: StringFieldUpdateOperationsInput | string
    sharedPostId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    conversation?: ArchivedConversationUpdateOneRequiredWithoutMessagesNestedInput
    deletionLogs?: ArchiveDeletionLogUpdateManyWithoutMessageNestedInput
  }

  export type ArchivedMessageUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    archivedConversationId?: BigIntFieldUpdateOperationsInput | bigint | number
    operationalMessageId?: BigIntFieldUpdateOperationsInput | bigint | number
    senderId?: IntFieldUpdateOperationsInput | number
    receiverId?: IntFieldUpdateOperationsInput | number
    senderName?: StringFieldUpdateOperationsInput | string
    receiverName?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    messageType?: StringFieldUpdateOperationsInput | string
    sharedPostId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletionLogs?: ArchiveDeletionLogUncheckedUpdateManyWithoutMessageNestedInput
  }

  export type ArchivedMessageCreateManyInput = {
    id?: bigint | number
    archivedConversationId: bigint | number
    operationalMessageId: bigint | number
    senderId: number
    receiverId: number
    senderName: string
    receiverName: string
    content: string
    messageType?: string
    sharedPostId?: number | null
    createdAt?: Date | string
  }

  export type ArchivedMessageUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    operationalMessageId?: BigIntFieldUpdateOperationsInput | bigint | number
    senderId?: IntFieldUpdateOperationsInput | number
    receiverId?: IntFieldUpdateOperationsInput | number
    senderName?: StringFieldUpdateOperationsInput | string
    receiverName?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    messageType?: StringFieldUpdateOperationsInput | string
    sharedPostId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArchivedMessageUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    archivedConversationId?: BigIntFieldUpdateOperationsInput | bigint | number
    operationalMessageId?: BigIntFieldUpdateOperationsInput | bigint | number
    senderId?: IntFieldUpdateOperationsInput | number
    receiverId?: IntFieldUpdateOperationsInput | number
    senderName?: StringFieldUpdateOperationsInput | string
    receiverName?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    messageType?: StringFieldUpdateOperationsInput | string
    sharedPostId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArchiveDeletionLogCreateInput = {
    id?: bigint | number
    requestedBy: number
    deletionType: string
    deletedAt?: Date | string
    conversation: ArchivedConversationCreateNestedOneWithoutDeletionLogsInput
    message?: ArchivedMessageCreateNestedOneWithoutDeletionLogsInput
  }

  export type ArchiveDeletionLogUncheckedCreateInput = {
    id?: bigint | number
    archivedConversationId: bigint | number
    archivedMessageId?: bigint | number | null
    requestedBy: number
    deletionType: string
    deletedAt?: Date | string
  }

  export type ArchiveDeletionLogUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    requestedBy?: IntFieldUpdateOperationsInput | number
    deletionType?: StringFieldUpdateOperationsInput | string
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    conversation?: ArchivedConversationUpdateOneRequiredWithoutDeletionLogsNestedInput
    message?: ArchivedMessageUpdateOneWithoutDeletionLogsNestedInput
  }

  export type ArchiveDeletionLogUncheckedUpdateInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    archivedConversationId?: BigIntFieldUpdateOperationsInput | bigint | number
    archivedMessageId?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    requestedBy?: IntFieldUpdateOperationsInput | number
    deletionType?: StringFieldUpdateOperationsInput | string
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArchiveDeletionLogCreateManyInput = {
    id?: bigint | number
    archivedConversationId: bigint | number
    archivedMessageId?: bigint | number | null
    requestedBy: number
    deletionType: string
    deletedAt?: Date | string
  }

  export type ArchiveDeletionLogUpdateManyMutationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    requestedBy?: IntFieldUpdateOperationsInput | number
    deletionType?: StringFieldUpdateOperationsInput | string
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArchiveDeletionLogUncheckedUpdateManyInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    archivedConversationId?: BigIntFieldUpdateOperationsInput | bigint | number
    archivedMessageId?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    requestedBy?: IntFieldUpdateOperationsInput | number
    deletionType?: StringFieldUpdateOperationsInput | string
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[]
    notIn?: bigint[] | number[]
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type ArchivedMessageListRelationFilter = {
    every?: ArchivedMessageWhereInput
    some?: ArchivedMessageWhereInput
    none?: ArchivedMessageWhereInput
  }

  export type ArchiveDeletionLogListRelationFilter = {
    every?: ArchiveDeletionLogWhereInput
    some?: ArchiveDeletionLogWhereInput
    none?: ArchiveDeletionLogWhereInput
  }

  export type ArchivedMessageOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ArchiveDeletionLogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ArchivedConversationOrderByRelevanceInput = {
    fields: ArchivedConversationOrderByRelevanceFieldEnum | ArchivedConversationOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type ArchivedConversationCountOrderByAggregateInput = {
    id?: SortOrder
    operationalConversationId?: SortOrder
    userOneId?: SortOrder
    userTwoId?: SortOrder
    userOneName?: SortOrder
    userTwoName?: SortOrder
    createdAt?: SortOrder
  }

  export type ArchivedConversationAvgOrderByAggregateInput = {
    id?: SortOrder
    operationalConversationId?: SortOrder
    userOneId?: SortOrder
    userTwoId?: SortOrder
  }

  export type ArchivedConversationMaxOrderByAggregateInput = {
    id?: SortOrder
    operationalConversationId?: SortOrder
    userOneId?: SortOrder
    userTwoId?: SortOrder
    userOneName?: SortOrder
    userTwoName?: SortOrder
    createdAt?: SortOrder
  }

  export type ArchivedConversationMinOrderByAggregateInput = {
    id?: SortOrder
    operationalConversationId?: SortOrder
    userOneId?: SortOrder
    userTwoId?: SortOrder
    userOneName?: SortOrder
    userTwoName?: SortOrder
    createdAt?: SortOrder
  }

  export type ArchivedConversationSumOrderByAggregateInput = {
    id?: SortOrder
    operationalConversationId?: SortOrder
    userOneId?: SortOrder
    userTwoId?: SortOrder
  }

  export type BigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[]
    notIn?: bigint[] | number[]
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type ArchivedConversationScalarRelationFilter = {
    is?: ArchivedConversationWhereInput
    isNot?: ArchivedConversationWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ArchivedMessageOrderByRelevanceInput = {
    fields: ArchivedMessageOrderByRelevanceFieldEnum | ArchivedMessageOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type ArchivedMessageCountOrderByAggregateInput = {
    id?: SortOrder
    archivedConversationId?: SortOrder
    operationalMessageId?: SortOrder
    senderId?: SortOrder
    receiverId?: SortOrder
    senderName?: SortOrder
    receiverName?: SortOrder
    content?: SortOrder
    messageType?: SortOrder
    sharedPostId?: SortOrder
    createdAt?: SortOrder
  }

  export type ArchivedMessageAvgOrderByAggregateInput = {
    id?: SortOrder
    archivedConversationId?: SortOrder
    operationalMessageId?: SortOrder
    senderId?: SortOrder
    receiverId?: SortOrder
    sharedPostId?: SortOrder
  }

  export type ArchivedMessageMaxOrderByAggregateInput = {
    id?: SortOrder
    archivedConversationId?: SortOrder
    operationalMessageId?: SortOrder
    senderId?: SortOrder
    receiverId?: SortOrder
    senderName?: SortOrder
    receiverName?: SortOrder
    content?: SortOrder
    messageType?: SortOrder
    sharedPostId?: SortOrder
    createdAt?: SortOrder
  }

  export type ArchivedMessageMinOrderByAggregateInput = {
    id?: SortOrder
    archivedConversationId?: SortOrder
    operationalMessageId?: SortOrder
    senderId?: SortOrder
    receiverId?: SortOrder
    senderName?: SortOrder
    receiverName?: SortOrder
    content?: SortOrder
    messageType?: SortOrder
    sharedPostId?: SortOrder
    createdAt?: SortOrder
  }

  export type ArchivedMessageSumOrderByAggregateInput = {
    id?: SortOrder
    archivedConversationId?: SortOrder
    operationalMessageId?: SortOrder
    senderId?: SortOrder
    receiverId?: SortOrder
    sharedPostId?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type BigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null
  }

  export type ArchivedMessageNullableScalarRelationFilter = {
    is?: ArchivedMessageWhereInput | null
    isNot?: ArchivedMessageWhereInput | null
  }

  export type ArchiveDeletionLogOrderByRelevanceInput = {
    fields: ArchiveDeletionLogOrderByRelevanceFieldEnum | ArchiveDeletionLogOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type ArchiveDeletionLogCountOrderByAggregateInput = {
    id?: SortOrder
    archivedConversationId?: SortOrder
    archivedMessageId?: SortOrder
    requestedBy?: SortOrder
    deletionType?: SortOrder
    deletedAt?: SortOrder
  }

  export type ArchiveDeletionLogAvgOrderByAggregateInput = {
    id?: SortOrder
    archivedConversationId?: SortOrder
    archivedMessageId?: SortOrder
    requestedBy?: SortOrder
  }

  export type ArchiveDeletionLogMaxOrderByAggregateInput = {
    id?: SortOrder
    archivedConversationId?: SortOrder
    archivedMessageId?: SortOrder
    requestedBy?: SortOrder
    deletionType?: SortOrder
    deletedAt?: SortOrder
  }

  export type ArchiveDeletionLogMinOrderByAggregateInput = {
    id?: SortOrder
    archivedConversationId?: SortOrder
    archivedMessageId?: SortOrder
    requestedBy?: SortOrder
    deletionType?: SortOrder
    deletedAt?: SortOrder
  }

  export type ArchiveDeletionLogSumOrderByAggregateInput = {
    id?: SortOrder
    archivedConversationId?: SortOrder
    archivedMessageId?: SortOrder
    requestedBy?: SortOrder
  }

  export type BigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedBigIntNullableFilter<$PrismaModel>
    _min?: NestedBigIntNullableFilter<$PrismaModel>
    _max?: NestedBigIntNullableFilter<$PrismaModel>
  }

  export type ArchivedMessageCreateNestedManyWithoutConversationInput = {
    create?: XOR<ArchivedMessageCreateWithoutConversationInput, ArchivedMessageUncheckedCreateWithoutConversationInput> | ArchivedMessageCreateWithoutConversationInput[] | ArchivedMessageUncheckedCreateWithoutConversationInput[]
    connectOrCreate?: ArchivedMessageCreateOrConnectWithoutConversationInput | ArchivedMessageCreateOrConnectWithoutConversationInput[]
    createMany?: ArchivedMessageCreateManyConversationInputEnvelope
    connect?: ArchivedMessageWhereUniqueInput | ArchivedMessageWhereUniqueInput[]
  }

  export type ArchiveDeletionLogCreateNestedManyWithoutConversationInput = {
    create?: XOR<ArchiveDeletionLogCreateWithoutConversationInput, ArchiveDeletionLogUncheckedCreateWithoutConversationInput> | ArchiveDeletionLogCreateWithoutConversationInput[] | ArchiveDeletionLogUncheckedCreateWithoutConversationInput[]
    connectOrCreate?: ArchiveDeletionLogCreateOrConnectWithoutConversationInput | ArchiveDeletionLogCreateOrConnectWithoutConversationInput[]
    createMany?: ArchiveDeletionLogCreateManyConversationInputEnvelope
    connect?: ArchiveDeletionLogWhereUniqueInput | ArchiveDeletionLogWhereUniqueInput[]
  }

  export type ArchivedMessageUncheckedCreateNestedManyWithoutConversationInput = {
    create?: XOR<ArchivedMessageCreateWithoutConversationInput, ArchivedMessageUncheckedCreateWithoutConversationInput> | ArchivedMessageCreateWithoutConversationInput[] | ArchivedMessageUncheckedCreateWithoutConversationInput[]
    connectOrCreate?: ArchivedMessageCreateOrConnectWithoutConversationInput | ArchivedMessageCreateOrConnectWithoutConversationInput[]
    createMany?: ArchivedMessageCreateManyConversationInputEnvelope
    connect?: ArchivedMessageWhereUniqueInput | ArchivedMessageWhereUniqueInput[]
  }

  export type ArchiveDeletionLogUncheckedCreateNestedManyWithoutConversationInput = {
    create?: XOR<ArchiveDeletionLogCreateWithoutConversationInput, ArchiveDeletionLogUncheckedCreateWithoutConversationInput> | ArchiveDeletionLogCreateWithoutConversationInput[] | ArchiveDeletionLogUncheckedCreateWithoutConversationInput[]
    connectOrCreate?: ArchiveDeletionLogCreateOrConnectWithoutConversationInput | ArchiveDeletionLogCreateOrConnectWithoutConversationInput[]
    createMany?: ArchiveDeletionLogCreateManyConversationInputEnvelope
    connect?: ArchiveDeletionLogWhereUniqueInput | ArchiveDeletionLogWhereUniqueInput[]
  }

  export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ArchivedMessageUpdateManyWithoutConversationNestedInput = {
    create?: XOR<ArchivedMessageCreateWithoutConversationInput, ArchivedMessageUncheckedCreateWithoutConversationInput> | ArchivedMessageCreateWithoutConversationInput[] | ArchivedMessageUncheckedCreateWithoutConversationInput[]
    connectOrCreate?: ArchivedMessageCreateOrConnectWithoutConversationInput | ArchivedMessageCreateOrConnectWithoutConversationInput[]
    upsert?: ArchivedMessageUpsertWithWhereUniqueWithoutConversationInput | ArchivedMessageUpsertWithWhereUniqueWithoutConversationInput[]
    createMany?: ArchivedMessageCreateManyConversationInputEnvelope
    set?: ArchivedMessageWhereUniqueInput | ArchivedMessageWhereUniqueInput[]
    disconnect?: ArchivedMessageWhereUniqueInput | ArchivedMessageWhereUniqueInput[]
    delete?: ArchivedMessageWhereUniqueInput | ArchivedMessageWhereUniqueInput[]
    connect?: ArchivedMessageWhereUniqueInput | ArchivedMessageWhereUniqueInput[]
    update?: ArchivedMessageUpdateWithWhereUniqueWithoutConversationInput | ArchivedMessageUpdateWithWhereUniqueWithoutConversationInput[]
    updateMany?: ArchivedMessageUpdateManyWithWhereWithoutConversationInput | ArchivedMessageUpdateManyWithWhereWithoutConversationInput[]
    deleteMany?: ArchivedMessageScalarWhereInput | ArchivedMessageScalarWhereInput[]
  }

  export type ArchiveDeletionLogUpdateManyWithoutConversationNestedInput = {
    create?: XOR<ArchiveDeletionLogCreateWithoutConversationInput, ArchiveDeletionLogUncheckedCreateWithoutConversationInput> | ArchiveDeletionLogCreateWithoutConversationInput[] | ArchiveDeletionLogUncheckedCreateWithoutConversationInput[]
    connectOrCreate?: ArchiveDeletionLogCreateOrConnectWithoutConversationInput | ArchiveDeletionLogCreateOrConnectWithoutConversationInput[]
    upsert?: ArchiveDeletionLogUpsertWithWhereUniqueWithoutConversationInput | ArchiveDeletionLogUpsertWithWhereUniqueWithoutConversationInput[]
    createMany?: ArchiveDeletionLogCreateManyConversationInputEnvelope
    set?: ArchiveDeletionLogWhereUniqueInput | ArchiveDeletionLogWhereUniqueInput[]
    disconnect?: ArchiveDeletionLogWhereUniqueInput | ArchiveDeletionLogWhereUniqueInput[]
    delete?: ArchiveDeletionLogWhereUniqueInput | ArchiveDeletionLogWhereUniqueInput[]
    connect?: ArchiveDeletionLogWhereUniqueInput | ArchiveDeletionLogWhereUniqueInput[]
    update?: ArchiveDeletionLogUpdateWithWhereUniqueWithoutConversationInput | ArchiveDeletionLogUpdateWithWhereUniqueWithoutConversationInput[]
    updateMany?: ArchiveDeletionLogUpdateManyWithWhereWithoutConversationInput | ArchiveDeletionLogUpdateManyWithWhereWithoutConversationInput[]
    deleteMany?: ArchiveDeletionLogScalarWhereInput | ArchiveDeletionLogScalarWhereInput[]
  }

  export type ArchivedMessageUncheckedUpdateManyWithoutConversationNestedInput = {
    create?: XOR<ArchivedMessageCreateWithoutConversationInput, ArchivedMessageUncheckedCreateWithoutConversationInput> | ArchivedMessageCreateWithoutConversationInput[] | ArchivedMessageUncheckedCreateWithoutConversationInput[]
    connectOrCreate?: ArchivedMessageCreateOrConnectWithoutConversationInput | ArchivedMessageCreateOrConnectWithoutConversationInput[]
    upsert?: ArchivedMessageUpsertWithWhereUniqueWithoutConversationInput | ArchivedMessageUpsertWithWhereUniqueWithoutConversationInput[]
    createMany?: ArchivedMessageCreateManyConversationInputEnvelope
    set?: ArchivedMessageWhereUniqueInput | ArchivedMessageWhereUniqueInput[]
    disconnect?: ArchivedMessageWhereUniqueInput | ArchivedMessageWhereUniqueInput[]
    delete?: ArchivedMessageWhereUniqueInput | ArchivedMessageWhereUniqueInput[]
    connect?: ArchivedMessageWhereUniqueInput | ArchivedMessageWhereUniqueInput[]
    update?: ArchivedMessageUpdateWithWhereUniqueWithoutConversationInput | ArchivedMessageUpdateWithWhereUniqueWithoutConversationInput[]
    updateMany?: ArchivedMessageUpdateManyWithWhereWithoutConversationInput | ArchivedMessageUpdateManyWithWhereWithoutConversationInput[]
    deleteMany?: ArchivedMessageScalarWhereInput | ArchivedMessageScalarWhereInput[]
  }

  export type ArchiveDeletionLogUncheckedUpdateManyWithoutConversationNestedInput = {
    create?: XOR<ArchiveDeletionLogCreateWithoutConversationInput, ArchiveDeletionLogUncheckedCreateWithoutConversationInput> | ArchiveDeletionLogCreateWithoutConversationInput[] | ArchiveDeletionLogUncheckedCreateWithoutConversationInput[]
    connectOrCreate?: ArchiveDeletionLogCreateOrConnectWithoutConversationInput | ArchiveDeletionLogCreateOrConnectWithoutConversationInput[]
    upsert?: ArchiveDeletionLogUpsertWithWhereUniqueWithoutConversationInput | ArchiveDeletionLogUpsertWithWhereUniqueWithoutConversationInput[]
    createMany?: ArchiveDeletionLogCreateManyConversationInputEnvelope
    set?: ArchiveDeletionLogWhereUniqueInput | ArchiveDeletionLogWhereUniqueInput[]
    disconnect?: ArchiveDeletionLogWhereUniqueInput | ArchiveDeletionLogWhereUniqueInput[]
    delete?: ArchiveDeletionLogWhereUniqueInput | ArchiveDeletionLogWhereUniqueInput[]
    connect?: ArchiveDeletionLogWhereUniqueInput | ArchiveDeletionLogWhereUniqueInput[]
    update?: ArchiveDeletionLogUpdateWithWhereUniqueWithoutConversationInput | ArchiveDeletionLogUpdateWithWhereUniqueWithoutConversationInput[]
    updateMany?: ArchiveDeletionLogUpdateManyWithWhereWithoutConversationInput | ArchiveDeletionLogUpdateManyWithWhereWithoutConversationInput[]
    deleteMany?: ArchiveDeletionLogScalarWhereInput | ArchiveDeletionLogScalarWhereInput[]
  }

  export type ArchivedConversationCreateNestedOneWithoutMessagesInput = {
    create?: XOR<ArchivedConversationCreateWithoutMessagesInput, ArchivedConversationUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: ArchivedConversationCreateOrConnectWithoutMessagesInput
    connect?: ArchivedConversationWhereUniqueInput
  }

  export type ArchiveDeletionLogCreateNestedManyWithoutMessageInput = {
    create?: XOR<ArchiveDeletionLogCreateWithoutMessageInput, ArchiveDeletionLogUncheckedCreateWithoutMessageInput> | ArchiveDeletionLogCreateWithoutMessageInput[] | ArchiveDeletionLogUncheckedCreateWithoutMessageInput[]
    connectOrCreate?: ArchiveDeletionLogCreateOrConnectWithoutMessageInput | ArchiveDeletionLogCreateOrConnectWithoutMessageInput[]
    createMany?: ArchiveDeletionLogCreateManyMessageInputEnvelope
    connect?: ArchiveDeletionLogWhereUniqueInput | ArchiveDeletionLogWhereUniqueInput[]
  }

  export type ArchiveDeletionLogUncheckedCreateNestedManyWithoutMessageInput = {
    create?: XOR<ArchiveDeletionLogCreateWithoutMessageInput, ArchiveDeletionLogUncheckedCreateWithoutMessageInput> | ArchiveDeletionLogCreateWithoutMessageInput[] | ArchiveDeletionLogUncheckedCreateWithoutMessageInput[]
    connectOrCreate?: ArchiveDeletionLogCreateOrConnectWithoutMessageInput | ArchiveDeletionLogCreateOrConnectWithoutMessageInput[]
    createMany?: ArchiveDeletionLogCreateManyMessageInputEnvelope
    connect?: ArchiveDeletionLogWhereUniqueInput | ArchiveDeletionLogWhereUniqueInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ArchivedConversationUpdateOneRequiredWithoutMessagesNestedInput = {
    create?: XOR<ArchivedConversationCreateWithoutMessagesInput, ArchivedConversationUncheckedCreateWithoutMessagesInput>
    connectOrCreate?: ArchivedConversationCreateOrConnectWithoutMessagesInput
    upsert?: ArchivedConversationUpsertWithoutMessagesInput
    connect?: ArchivedConversationWhereUniqueInput
    update?: XOR<XOR<ArchivedConversationUpdateToOneWithWhereWithoutMessagesInput, ArchivedConversationUpdateWithoutMessagesInput>, ArchivedConversationUncheckedUpdateWithoutMessagesInput>
  }

  export type ArchiveDeletionLogUpdateManyWithoutMessageNestedInput = {
    create?: XOR<ArchiveDeletionLogCreateWithoutMessageInput, ArchiveDeletionLogUncheckedCreateWithoutMessageInput> | ArchiveDeletionLogCreateWithoutMessageInput[] | ArchiveDeletionLogUncheckedCreateWithoutMessageInput[]
    connectOrCreate?: ArchiveDeletionLogCreateOrConnectWithoutMessageInput | ArchiveDeletionLogCreateOrConnectWithoutMessageInput[]
    upsert?: ArchiveDeletionLogUpsertWithWhereUniqueWithoutMessageInput | ArchiveDeletionLogUpsertWithWhereUniqueWithoutMessageInput[]
    createMany?: ArchiveDeletionLogCreateManyMessageInputEnvelope
    set?: ArchiveDeletionLogWhereUniqueInput | ArchiveDeletionLogWhereUniqueInput[]
    disconnect?: ArchiveDeletionLogWhereUniqueInput | ArchiveDeletionLogWhereUniqueInput[]
    delete?: ArchiveDeletionLogWhereUniqueInput | ArchiveDeletionLogWhereUniqueInput[]
    connect?: ArchiveDeletionLogWhereUniqueInput | ArchiveDeletionLogWhereUniqueInput[]
    update?: ArchiveDeletionLogUpdateWithWhereUniqueWithoutMessageInput | ArchiveDeletionLogUpdateWithWhereUniqueWithoutMessageInput[]
    updateMany?: ArchiveDeletionLogUpdateManyWithWhereWithoutMessageInput | ArchiveDeletionLogUpdateManyWithWhereWithoutMessageInput[]
    deleteMany?: ArchiveDeletionLogScalarWhereInput | ArchiveDeletionLogScalarWhereInput[]
  }

  export type ArchiveDeletionLogUncheckedUpdateManyWithoutMessageNestedInput = {
    create?: XOR<ArchiveDeletionLogCreateWithoutMessageInput, ArchiveDeletionLogUncheckedCreateWithoutMessageInput> | ArchiveDeletionLogCreateWithoutMessageInput[] | ArchiveDeletionLogUncheckedCreateWithoutMessageInput[]
    connectOrCreate?: ArchiveDeletionLogCreateOrConnectWithoutMessageInput | ArchiveDeletionLogCreateOrConnectWithoutMessageInput[]
    upsert?: ArchiveDeletionLogUpsertWithWhereUniqueWithoutMessageInput | ArchiveDeletionLogUpsertWithWhereUniqueWithoutMessageInput[]
    createMany?: ArchiveDeletionLogCreateManyMessageInputEnvelope
    set?: ArchiveDeletionLogWhereUniqueInput | ArchiveDeletionLogWhereUniqueInput[]
    disconnect?: ArchiveDeletionLogWhereUniqueInput | ArchiveDeletionLogWhereUniqueInput[]
    delete?: ArchiveDeletionLogWhereUniqueInput | ArchiveDeletionLogWhereUniqueInput[]
    connect?: ArchiveDeletionLogWhereUniqueInput | ArchiveDeletionLogWhereUniqueInput[]
    update?: ArchiveDeletionLogUpdateWithWhereUniqueWithoutMessageInput | ArchiveDeletionLogUpdateWithWhereUniqueWithoutMessageInput[]
    updateMany?: ArchiveDeletionLogUpdateManyWithWhereWithoutMessageInput | ArchiveDeletionLogUpdateManyWithWhereWithoutMessageInput[]
    deleteMany?: ArchiveDeletionLogScalarWhereInput | ArchiveDeletionLogScalarWhereInput[]
  }

  export type ArchivedConversationCreateNestedOneWithoutDeletionLogsInput = {
    create?: XOR<ArchivedConversationCreateWithoutDeletionLogsInput, ArchivedConversationUncheckedCreateWithoutDeletionLogsInput>
    connectOrCreate?: ArchivedConversationCreateOrConnectWithoutDeletionLogsInput
    connect?: ArchivedConversationWhereUniqueInput
  }

  export type ArchivedMessageCreateNestedOneWithoutDeletionLogsInput = {
    create?: XOR<ArchivedMessageCreateWithoutDeletionLogsInput, ArchivedMessageUncheckedCreateWithoutDeletionLogsInput>
    connectOrCreate?: ArchivedMessageCreateOrConnectWithoutDeletionLogsInput
    connect?: ArchivedMessageWhereUniqueInput
  }

  export type ArchivedConversationUpdateOneRequiredWithoutDeletionLogsNestedInput = {
    create?: XOR<ArchivedConversationCreateWithoutDeletionLogsInput, ArchivedConversationUncheckedCreateWithoutDeletionLogsInput>
    connectOrCreate?: ArchivedConversationCreateOrConnectWithoutDeletionLogsInput
    upsert?: ArchivedConversationUpsertWithoutDeletionLogsInput
    connect?: ArchivedConversationWhereUniqueInput
    update?: XOR<XOR<ArchivedConversationUpdateToOneWithWhereWithoutDeletionLogsInput, ArchivedConversationUpdateWithoutDeletionLogsInput>, ArchivedConversationUncheckedUpdateWithoutDeletionLogsInput>
  }

  export type ArchivedMessageUpdateOneWithoutDeletionLogsNestedInput = {
    create?: XOR<ArchivedMessageCreateWithoutDeletionLogsInput, ArchivedMessageUncheckedCreateWithoutDeletionLogsInput>
    connectOrCreate?: ArchivedMessageCreateOrConnectWithoutDeletionLogsInput
    upsert?: ArchivedMessageUpsertWithoutDeletionLogsInput
    disconnect?: ArchivedMessageWhereInput | boolean
    delete?: ArchivedMessageWhereInput | boolean
    connect?: ArchivedMessageWhereUniqueInput
    update?: XOR<XOR<ArchivedMessageUpdateToOneWithWhereWithoutDeletionLogsInput, ArchivedMessageUpdateWithoutDeletionLogsInput>, ArchivedMessageUncheckedUpdateWithoutDeletionLogsInput>
  }

  export type NullableBigIntFieldUpdateOperationsInput = {
    set?: bigint | number | null
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type NestedBigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[]
    notIn?: bigint[] | number[]
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedBigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[]
    notIn?: bigint[] | number[]
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null
  }

  export type NestedBigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedBigIntNullableFilter<$PrismaModel>
    _min?: NestedBigIntNullableFilter<$PrismaModel>
    _max?: NestedBigIntNullableFilter<$PrismaModel>
  }

  export type ArchivedMessageCreateWithoutConversationInput = {
    id?: bigint | number
    operationalMessageId: bigint | number
    senderId: number
    receiverId: number
    senderName: string
    receiverName: string
    content: string
    messageType?: string
    sharedPostId?: number | null
    createdAt?: Date | string
    deletionLogs?: ArchiveDeletionLogCreateNestedManyWithoutMessageInput
  }

  export type ArchivedMessageUncheckedCreateWithoutConversationInput = {
    id?: bigint | number
    operationalMessageId: bigint | number
    senderId: number
    receiverId: number
    senderName: string
    receiverName: string
    content: string
    messageType?: string
    sharedPostId?: number | null
    createdAt?: Date | string
    deletionLogs?: ArchiveDeletionLogUncheckedCreateNestedManyWithoutMessageInput
  }

  export type ArchivedMessageCreateOrConnectWithoutConversationInput = {
    where: ArchivedMessageWhereUniqueInput
    create: XOR<ArchivedMessageCreateWithoutConversationInput, ArchivedMessageUncheckedCreateWithoutConversationInput>
  }

  export type ArchivedMessageCreateManyConversationInputEnvelope = {
    data: ArchivedMessageCreateManyConversationInput | ArchivedMessageCreateManyConversationInput[]
    skipDuplicates?: boolean
  }

  export type ArchiveDeletionLogCreateWithoutConversationInput = {
    id?: bigint | number
    requestedBy: number
    deletionType: string
    deletedAt?: Date | string
    message?: ArchivedMessageCreateNestedOneWithoutDeletionLogsInput
  }

  export type ArchiveDeletionLogUncheckedCreateWithoutConversationInput = {
    id?: bigint | number
    archivedMessageId?: bigint | number | null
    requestedBy: number
    deletionType: string
    deletedAt?: Date | string
  }

  export type ArchiveDeletionLogCreateOrConnectWithoutConversationInput = {
    where: ArchiveDeletionLogWhereUniqueInput
    create: XOR<ArchiveDeletionLogCreateWithoutConversationInput, ArchiveDeletionLogUncheckedCreateWithoutConversationInput>
  }

  export type ArchiveDeletionLogCreateManyConversationInputEnvelope = {
    data: ArchiveDeletionLogCreateManyConversationInput | ArchiveDeletionLogCreateManyConversationInput[]
    skipDuplicates?: boolean
  }

  export type ArchivedMessageUpsertWithWhereUniqueWithoutConversationInput = {
    where: ArchivedMessageWhereUniqueInput
    update: XOR<ArchivedMessageUpdateWithoutConversationInput, ArchivedMessageUncheckedUpdateWithoutConversationInput>
    create: XOR<ArchivedMessageCreateWithoutConversationInput, ArchivedMessageUncheckedCreateWithoutConversationInput>
  }

  export type ArchivedMessageUpdateWithWhereUniqueWithoutConversationInput = {
    where: ArchivedMessageWhereUniqueInput
    data: XOR<ArchivedMessageUpdateWithoutConversationInput, ArchivedMessageUncheckedUpdateWithoutConversationInput>
  }

  export type ArchivedMessageUpdateManyWithWhereWithoutConversationInput = {
    where: ArchivedMessageScalarWhereInput
    data: XOR<ArchivedMessageUpdateManyMutationInput, ArchivedMessageUncheckedUpdateManyWithoutConversationInput>
  }

  export type ArchivedMessageScalarWhereInput = {
    AND?: ArchivedMessageScalarWhereInput | ArchivedMessageScalarWhereInput[]
    OR?: ArchivedMessageScalarWhereInput[]
    NOT?: ArchivedMessageScalarWhereInput | ArchivedMessageScalarWhereInput[]
    id?: BigIntFilter<"ArchivedMessage"> | bigint | number
    archivedConversationId?: BigIntFilter<"ArchivedMessage"> | bigint | number
    operationalMessageId?: BigIntFilter<"ArchivedMessage"> | bigint | number
    senderId?: IntFilter<"ArchivedMessage"> | number
    receiverId?: IntFilter<"ArchivedMessage"> | number
    senderName?: StringFilter<"ArchivedMessage"> | string
    receiverName?: StringFilter<"ArchivedMessage"> | string
    content?: StringFilter<"ArchivedMessage"> | string
    messageType?: StringFilter<"ArchivedMessage"> | string
    sharedPostId?: IntNullableFilter<"ArchivedMessage"> | number | null
    createdAt?: DateTimeFilter<"ArchivedMessage"> | Date | string
  }

  export type ArchiveDeletionLogUpsertWithWhereUniqueWithoutConversationInput = {
    where: ArchiveDeletionLogWhereUniqueInput
    update: XOR<ArchiveDeletionLogUpdateWithoutConversationInput, ArchiveDeletionLogUncheckedUpdateWithoutConversationInput>
    create: XOR<ArchiveDeletionLogCreateWithoutConversationInput, ArchiveDeletionLogUncheckedCreateWithoutConversationInput>
  }

  export type ArchiveDeletionLogUpdateWithWhereUniqueWithoutConversationInput = {
    where: ArchiveDeletionLogWhereUniqueInput
    data: XOR<ArchiveDeletionLogUpdateWithoutConversationInput, ArchiveDeletionLogUncheckedUpdateWithoutConversationInput>
  }

  export type ArchiveDeletionLogUpdateManyWithWhereWithoutConversationInput = {
    where: ArchiveDeletionLogScalarWhereInput
    data: XOR<ArchiveDeletionLogUpdateManyMutationInput, ArchiveDeletionLogUncheckedUpdateManyWithoutConversationInput>
  }

  export type ArchiveDeletionLogScalarWhereInput = {
    AND?: ArchiveDeletionLogScalarWhereInput | ArchiveDeletionLogScalarWhereInput[]
    OR?: ArchiveDeletionLogScalarWhereInput[]
    NOT?: ArchiveDeletionLogScalarWhereInput | ArchiveDeletionLogScalarWhereInput[]
    id?: BigIntFilter<"ArchiveDeletionLog"> | bigint | number
    archivedConversationId?: BigIntFilter<"ArchiveDeletionLog"> | bigint | number
    archivedMessageId?: BigIntNullableFilter<"ArchiveDeletionLog"> | bigint | number | null
    requestedBy?: IntFilter<"ArchiveDeletionLog"> | number
    deletionType?: StringFilter<"ArchiveDeletionLog"> | string
    deletedAt?: DateTimeFilter<"ArchiveDeletionLog"> | Date | string
  }

  export type ArchivedConversationCreateWithoutMessagesInput = {
    id?: bigint | number
    operationalConversationId: bigint | number
    userOneId: number
    userTwoId: number
    userOneName: string
    userTwoName: string
    createdAt?: Date | string
    deletionLogs?: ArchiveDeletionLogCreateNestedManyWithoutConversationInput
  }

  export type ArchivedConversationUncheckedCreateWithoutMessagesInput = {
    id?: bigint | number
    operationalConversationId: bigint | number
    userOneId: number
    userTwoId: number
    userOneName: string
    userTwoName: string
    createdAt?: Date | string
    deletionLogs?: ArchiveDeletionLogUncheckedCreateNestedManyWithoutConversationInput
  }

  export type ArchivedConversationCreateOrConnectWithoutMessagesInput = {
    where: ArchivedConversationWhereUniqueInput
    create: XOR<ArchivedConversationCreateWithoutMessagesInput, ArchivedConversationUncheckedCreateWithoutMessagesInput>
  }

  export type ArchiveDeletionLogCreateWithoutMessageInput = {
    id?: bigint | number
    requestedBy: number
    deletionType: string
    deletedAt?: Date | string
    conversation: ArchivedConversationCreateNestedOneWithoutDeletionLogsInput
  }

  export type ArchiveDeletionLogUncheckedCreateWithoutMessageInput = {
    id?: bigint | number
    archivedConversationId: bigint | number
    requestedBy: number
    deletionType: string
    deletedAt?: Date | string
  }

  export type ArchiveDeletionLogCreateOrConnectWithoutMessageInput = {
    where: ArchiveDeletionLogWhereUniqueInput
    create: XOR<ArchiveDeletionLogCreateWithoutMessageInput, ArchiveDeletionLogUncheckedCreateWithoutMessageInput>
  }

  export type ArchiveDeletionLogCreateManyMessageInputEnvelope = {
    data: ArchiveDeletionLogCreateManyMessageInput | ArchiveDeletionLogCreateManyMessageInput[]
    skipDuplicates?: boolean
  }

  export type ArchivedConversationUpsertWithoutMessagesInput = {
    update: XOR<ArchivedConversationUpdateWithoutMessagesInput, ArchivedConversationUncheckedUpdateWithoutMessagesInput>
    create: XOR<ArchivedConversationCreateWithoutMessagesInput, ArchivedConversationUncheckedCreateWithoutMessagesInput>
    where?: ArchivedConversationWhereInput
  }

  export type ArchivedConversationUpdateToOneWithWhereWithoutMessagesInput = {
    where?: ArchivedConversationWhereInput
    data: XOR<ArchivedConversationUpdateWithoutMessagesInput, ArchivedConversationUncheckedUpdateWithoutMessagesInput>
  }

  export type ArchivedConversationUpdateWithoutMessagesInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    operationalConversationId?: BigIntFieldUpdateOperationsInput | bigint | number
    userOneId?: IntFieldUpdateOperationsInput | number
    userTwoId?: IntFieldUpdateOperationsInput | number
    userOneName?: StringFieldUpdateOperationsInput | string
    userTwoName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletionLogs?: ArchiveDeletionLogUpdateManyWithoutConversationNestedInput
  }

  export type ArchivedConversationUncheckedUpdateWithoutMessagesInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    operationalConversationId?: BigIntFieldUpdateOperationsInput | bigint | number
    userOneId?: IntFieldUpdateOperationsInput | number
    userTwoId?: IntFieldUpdateOperationsInput | number
    userOneName?: StringFieldUpdateOperationsInput | string
    userTwoName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletionLogs?: ArchiveDeletionLogUncheckedUpdateManyWithoutConversationNestedInput
  }

  export type ArchiveDeletionLogUpsertWithWhereUniqueWithoutMessageInput = {
    where: ArchiveDeletionLogWhereUniqueInput
    update: XOR<ArchiveDeletionLogUpdateWithoutMessageInput, ArchiveDeletionLogUncheckedUpdateWithoutMessageInput>
    create: XOR<ArchiveDeletionLogCreateWithoutMessageInput, ArchiveDeletionLogUncheckedCreateWithoutMessageInput>
  }

  export type ArchiveDeletionLogUpdateWithWhereUniqueWithoutMessageInput = {
    where: ArchiveDeletionLogWhereUniqueInput
    data: XOR<ArchiveDeletionLogUpdateWithoutMessageInput, ArchiveDeletionLogUncheckedUpdateWithoutMessageInput>
  }

  export type ArchiveDeletionLogUpdateManyWithWhereWithoutMessageInput = {
    where: ArchiveDeletionLogScalarWhereInput
    data: XOR<ArchiveDeletionLogUpdateManyMutationInput, ArchiveDeletionLogUncheckedUpdateManyWithoutMessageInput>
  }

  export type ArchivedConversationCreateWithoutDeletionLogsInput = {
    id?: bigint | number
    operationalConversationId: bigint | number
    userOneId: number
    userTwoId: number
    userOneName: string
    userTwoName: string
    createdAt?: Date | string
    messages?: ArchivedMessageCreateNestedManyWithoutConversationInput
  }

  export type ArchivedConversationUncheckedCreateWithoutDeletionLogsInput = {
    id?: bigint | number
    operationalConversationId: bigint | number
    userOneId: number
    userTwoId: number
    userOneName: string
    userTwoName: string
    createdAt?: Date | string
    messages?: ArchivedMessageUncheckedCreateNestedManyWithoutConversationInput
  }

  export type ArchivedConversationCreateOrConnectWithoutDeletionLogsInput = {
    where: ArchivedConversationWhereUniqueInput
    create: XOR<ArchivedConversationCreateWithoutDeletionLogsInput, ArchivedConversationUncheckedCreateWithoutDeletionLogsInput>
  }

  export type ArchivedMessageCreateWithoutDeletionLogsInput = {
    id?: bigint | number
    operationalMessageId: bigint | number
    senderId: number
    receiverId: number
    senderName: string
    receiverName: string
    content: string
    messageType?: string
    sharedPostId?: number | null
    createdAt?: Date | string
    conversation: ArchivedConversationCreateNestedOneWithoutMessagesInput
  }

  export type ArchivedMessageUncheckedCreateWithoutDeletionLogsInput = {
    id?: bigint | number
    archivedConversationId: bigint | number
    operationalMessageId: bigint | number
    senderId: number
    receiverId: number
    senderName: string
    receiverName: string
    content: string
    messageType?: string
    sharedPostId?: number | null
    createdAt?: Date | string
  }

  export type ArchivedMessageCreateOrConnectWithoutDeletionLogsInput = {
    where: ArchivedMessageWhereUniqueInput
    create: XOR<ArchivedMessageCreateWithoutDeletionLogsInput, ArchivedMessageUncheckedCreateWithoutDeletionLogsInput>
  }

  export type ArchivedConversationUpsertWithoutDeletionLogsInput = {
    update: XOR<ArchivedConversationUpdateWithoutDeletionLogsInput, ArchivedConversationUncheckedUpdateWithoutDeletionLogsInput>
    create: XOR<ArchivedConversationCreateWithoutDeletionLogsInput, ArchivedConversationUncheckedCreateWithoutDeletionLogsInput>
    where?: ArchivedConversationWhereInput
  }

  export type ArchivedConversationUpdateToOneWithWhereWithoutDeletionLogsInput = {
    where?: ArchivedConversationWhereInput
    data: XOR<ArchivedConversationUpdateWithoutDeletionLogsInput, ArchivedConversationUncheckedUpdateWithoutDeletionLogsInput>
  }

  export type ArchivedConversationUpdateWithoutDeletionLogsInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    operationalConversationId?: BigIntFieldUpdateOperationsInput | bigint | number
    userOneId?: IntFieldUpdateOperationsInput | number
    userTwoId?: IntFieldUpdateOperationsInput | number
    userOneName?: StringFieldUpdateOperationsInput | string
    userTwoName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: ArchivedMessageUpdateManyWithoutConversationNestedInput
  }

  export type ArchivedConversationUncheckedUpdateWithoutDeletionLogsInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    operationalConversationId?: BigIntFieldUpdateOperationsInput | bigint | number
    userOneId?: IntFieldUpdateOperationsInput | number
    userTwoId?: IntFieldUpdateOperationsInput | number
    userOneName?: StringFieldUpdateOperationsInput | string
    userTwoName?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    messages?: ArchivedMessageUncheckedUpdateManyWithoutConversationNestedInput
  }

  export type ArchivedMessageUpsertWithoutDeletionLogsInput = {
    update: XOR<ArchivedMessageUpdateWithoutDeletionLogsInput, ArchivedMessageUncheckedUpdateWithoutDeletionLogsInput>
    create: XOR<ArchivedMessageCreateWithoutDeletionLogsInput, ArchivedMessageUncheckedCreateWithoutDeletionLogsInput>
    where?: ArchivedMessageWhereInput
  }

  export type ArchivedMessageUpdateToOneWithWhereWithoutDeletionLogsInput = {
    where?: ArchivedMessageWhereInput
    data: XOR<ArchivedMessageUpdateWithoutDeletionLogsInput, ArchivedMessageUncheckedUpdateWithoutDeletionLogsInput>
  }

  export type ArchivedMessageUpdateWithoutDeletionLogsInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    operationalMessageId?: BigIntFieldUpdateOperationsInput | bigint | number
    senderId?: IntFieldUpdateOperationsInput | number
    receiverId?: IntFieldUpdateOperationsInput | number
    senderName?: StringFieldUpdateOperationsInput | string
    receiverName?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    messageType?: StringFieldUpdateOperationsInput | string
    sharedPostId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    conversation?: ArchivedConversationUpdateOneRequiredWithoutMessagesNestedInput
  }

  export type ArchivedMessageUncheckedUpdateWithoutDeletionLogsInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    archivedConversationId?: BigIntFieldUpdateOperationsInput | bigint | number
    operationalMessageId?: BigIntFieldUpdateOperationsInput | bigint | number
    senderId?: IntFieldUpdateOperationsInput | number
    receiverId?: IntFieldUpdateOperationsInput | number
    senderName?: StringFieldUpdateOperationsInput | string
    receiverName?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    messageType?: StringFieldUpdateOperationsInput | string
    sharedPostId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArchivedMessageCreateManyConversationInput = {
    id?: bigint | number
    operationalMessageId: bigint | number
    senderId: number
    receiverId: number
    senderName: string
    receiverName: string
    content: string
    messageType?: string
    sharedPostId?: number | null
    createdAt?: Date | string
  }

  export type ArchiveDeletionLogCreateManyConversationInput = {
    id?: bigint | number
    archivedMessageId?: bigint | number | null
    requestedBy: number
    deletionType: string
    deletedAt?: Date | string
  }

  export type ArchivedMessageUpdateWithoutConversationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    operationalMessageId?: BigIntFieldUpdateOperationsInput | bigint | number
    senderId?: IntFieldUpdateOperationsInput | number
    receiverId?: IntFieldUpdateOperationsInput | number
    senderName?: StringFieldUpdateOperationsInput | string
    receiverName?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    messageType?: StringFieldUpdateOperationsInput | string
    sharedPostId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletionLogs?: ArchiveDeletionLogUpdateManyWithoutMessageNestedInput
  }

  export type ArchivedMessageUncheckedUpdateWithoutConversationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    operationalMessageId?: BigIntFieldUpdateOperationsInput | bigint | number
    senderId?: IntFieldUpdateOperationsInput | number
    receiverId?: IntFieldUpdateOperationsInput | number
    senderName?: StringFieldUpdateOperationsInput | string
    receiverName?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    messageType?: StringFieldUpdateOperationsInput | string
    sharedPostId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletionLogs?: ArchiveDeletionLogUncheckedUpdateManyWithoutMessageNestedInput
  }

  export type ArchivedMessageUncheckedUpdateManyWithoutConversationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    operationalMessageId?: BigIntFieldUpdateOperationsInput | bigint | number
    senderId?: IntFieldUpdateOperationsInput | number
    receiverId?: IntFieldUpdateOperationsInput | number
    senderName?: StringFieldUpdateOperationsInput | string
    receiverName?: StringFieldUpdateOperationsInput | string
    content?: StringFieldUpdateOperationsInput | string
    messageType?: StringFieldUpdateOperationsInput | string
    sharedPostId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArchiveDeletionLogUpdateWithoutConversationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    requestedBy?: IntFieldUpdateOperationsInput | number
    deletionType?: StringFieldUpdateOperationsInput | string
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    message?: ArchivedMessageUpdateOneWithoutDeletionLogsNestedInput
  }

  export type ArchiveDeletionLogUncheckedUpdateWithoutConversationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    archivedMessageId?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    requestedBy?: IntFieldUpdateOperationsInput | number
    deletionType?: StringFieldUpdateOperationsInput | string
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArchiveDeletionLogUncheckedUpdateManyWithoutConversationInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    archivedMessageId?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    requestedBy?: IntFieldUpdateOperationsInput | number
    deletionType?: StringFieldUpdateOperationsInput | string
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArchiveDeletionLogCreateManyMessageInput = {
    id?: bigint | number
    archivedConversationId: bigint | number
    requestedBy: number
    deletionType: string
    deletedAt?: Date | string
  }

  export type ArchiveDeletionLogUpdateWithoutMessageInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    requestedBy?: IntFieldUpdateOperationsInput | number
    deletionType?: StringFieldUpdateOperationsInput | string
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    conversation?: ArchivedConversationUpdateOneRequiredWithoutDeletionLogsNestedInput
  }

  export type ArchiveDeletionLogUncheckedUpdateWithoutMessageInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    archivedConversationId?: BigIntFieldUpdateOperationsInput | bigint | number
    requestedBy?: IntFieldUpdateOperationsInput | number
    deletionType?: StringFieldUpdateOperationsInput | string
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArchiveDeletionLogUncheckedUpdateManyWithoutMessageInput = {
    id?: BigIntFieldUpdateOperationsInput | bigint | number
    archivedConversationId?: BigIntFieldUpdateOperationsInput | bigint | number
    requestedBy?: IntFieldUpdateOperationsInput | number
    deletionType?: StringFieldUpdateOperationsInput | string
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}