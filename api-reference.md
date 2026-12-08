# Reference

> Source: [AmazonIotGreengrassClient](src/client.ts)

## Certificateauthorities

> Source: [Certificateauthorities](src/resources/certificateauthorities.ts)

<details>
<summary><code>createGroupCertificateAuthority(request: Certificateauthorities.CreateGroupCertificateAuthorityRequest, options?: RequestOptions): ApiPromise&lt;CreateGroupCertificateAuthorityResponse, Certificateauthorities.CreateGroupCertificateAuthorityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a CA for the group. If a CA already exists, it will rotate the existing CA.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.certificateauthorities.createGroupCertificateAuthority({
    groupId: "some example string",
  });
  // TODO: Handle 'response' of type CreateGroupCertificateAuthorityResponse
} catch (err) {
  // TODO: Handle 'err' of type Certificateauthorities.CreateGroupCertificateAuthorityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificateauthorities
  .createGroupCertificateAuthority({ groupId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateGroupCertificateAuthorityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupId</code> | <code>string</code> | The ID of the Greengrass group. |
| <code>xAmznClientToken?</code> | <code>string</code> | A client token used to correlate requests and responses. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificateauthorities.createGroupCertificateAuthority(request)`

- **OnSuccess**: <code>[CreateGroupCertificateAuthorityResponse](src/models/create-group-certificate-authority-response.ts)</code>
- **OnError**: throws <code>[Certificateauthorities.CreateGroupCertificateAuthorityError](src/resources/certificateauthorities.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificateauthorities.createGroupCertificateAuthority(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateGroupCertificateAuthorityResponse, Certificateauthorities.CreateGroupCertificateAuthorityError&gt;</code>, with `result.value` of type <code>[CreateGroupCertificateAuthorityResponse](src/models/create-group-certificate-authority-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGroupCertificateAuthority(request: Certificateauthorities.GetGroupCertificateAuthorityRequest, options?: RequestOptions): ApiPromise&lt;GetGroupCertificateAuthorityResponse, Certificateauthorities.GetGroupCertificateAuthorityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retreives the CA associated with a group. Returns the public key of the CA.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.certificateauthorities.getGroupCertificateAuthority({
    certificateAuthorityId: "some example string",
    groupId: "some example string",
  });
  // TODO: Handle 'response' of type GetGroupCertificateAuthorityResponse
} catch (err) {
  // TODO: Handle 'err' of type Certificateauthorities.GetGroupCertificateAuthorityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificateauthorities
  .getGroupCertificateAuthority({
    certificateAuthorityId: "some example string",
    groupId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetGroupCertificateAuthorityResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>certificateAuthorityId</code> | <code>string</code> | The ID of the certificate authority. |
| <code>groupId</code> | <code>string</code> | The ID of the Greengrass group. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificateauthorities.getGroupCertificateAuthority(request)`

- **OnSuccess**: <code>[GetGroupCertificateAuthorityResponse](src/models/get-group-certificate-authority-response.ts)</code>
- **OnError**: throws <code>[Certificateauthorities.GetGroupCertificateAuthorityError](src/resources/certificateauthorities.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificateauthorities.getGroupCertificateAuthority(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetGroupCertificateAuthorityResponse, Certificateauthorities.GetGroupCertificateAuthorityError&gt;</code>, with `result.value` of type <code>[GetGroupCertificateAuthorityResponse](src/models/get-group-certificate-authority-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGroupCertificateConfiguration(request: Certificateauthorities.GetGroupCertificateConfigurationRequest, options?: RequestOptions): ApiPromise&lt;GetGroupCertificateConfigurationResponse, Certificateauthorities.GetGroupCertificateConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the current configuration for the CA used by the group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.certificateauthorities.getGroupCertificateConfiguration({
    groupId: "some example string",
  });
  // TODO: Handle 'response' of type GetGroupCertificateConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Certificateauthorities.GetGroupCertificateConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificateauthorities
  .getGroupCertificateConfiguration({ groupId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetGroupCertificateConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupId</code> | <code>string</code> | The ID of the Greengrass group. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificateauthorities.getGroupCertificateConfiguration(request)`

- **OnSuccess**: <code>[GetGroupCertificateConfigurationResponse](src/models/get-group-certificate-configuration-response.ts)</code>
- **OnError**: throws <code>[Certificateauthorities.GetGroupCertificateConfigurationError](src/resources/certificateauthorities.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificateauthorities.getGroupCertificateConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetGroupCertificateConfigurationResponse, Certificateauthorities.GetGroupCertificateConfigurationError&gt;</code>, with `result.value` of type <code>[GetGroupCertificateConfigurationResponse](src/models/get-group-certificate-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGroupCertificateAuthorities(request: Certificateauthorities.ListGroupCertificateAuthoritiesRequest, options?: RequestOptions): ApiPromise&lt;ListGroupCertificateAuthoritiesResponse, Certificateauthorities.ListGroupCertificateAuthoritiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the current CAs for a group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.certificateauthorities.listGroupCertificateAuthorities({
    groupId: "some example string",
  });
  // TODO: Handle 'response' of type ListGroupCertificateAuthoritiesResponse
} catch (err) {
  // TODO: Handle 'err' of type Certificateauthorities.ListGroupCertificateAuthoritiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificateauthorities
  .listGroupCertificateAuthorities({ groupId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListGroupCertificateAuthoritiesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupId</code> | <code>string</code> | The ID of the Greengrass group. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificateauthorities.listGroupCertificateAuthorities(request)`

- **OnSuccess**: <code>[ListGroupCertificateAuthoritiesResponse](src/models/list-group-certificate-authorities-response.ts)</code>
- **OnError**: throws <code>[Certificateauthorities.ListGroupCertificateAuthoritiesError](src/resources/certificateauthorities.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificateauthorities.listGroupCertificateAuthorities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListGroupCertificateAuthoritiesResponse, Certificateauthorities.ListGroupCertificateAuthoritiesError&gt;</code>, with `result.value` of type <code>[ListGroupCertificateAuthoritiesResponse](src/models/list-group-certificate-authorities-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGroupCertificateConfiguration(request: Certificateauthorities.UpdateGroupCertificateConfigurationRequest, options?: RequestOptions): ApiPromise&lt;UpdateGroupCertificateConfigurationResponse, Certificateauthorities.UpdateGroupCertificateConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the Certificate expiry time for a group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.certificateauthorities.updateGroupCertificateConfiguration({
    groupId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateGroupCertificateConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Certificateauthorities.UpdateGroupCertificateConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.certificateauthorities
  .updateGroupCertificateConfiguration({ groupId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateGroupCertificateConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupId</code> | <code>string</code> | The ID of the Greengrass group. |
| <code>body?</code> | <code>[GreengrassGroupsCertificateauthoritiesConfigurationExpiryRequest](src/models/greengrass-groups-certificateauthorities-configuration-expiry-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.certificateauthorities.updateGroupCertificateConfiguration(request)`

- **OnSuccess**: <code>[UpdateGroupCertificateConfigurationResponse](src/models/update-group-certificate-configuration-response.ts)</code>
- **OnError**: throws <code>[Certificateauthorities.UpdateGroupCertificateConfigurationError](src/resources/certificateauthorities.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.certificateauthorities.updateGroupCertificateConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateGroupCertificateConfigurationResponse, Certificateauthorities.UpdateGroupCertificateConfigurationError&gt;</code>, with `result.value` of type <code>[UpdateGroupCertificateConfigurationResponse](src/models/update-group-certificate-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Greengrass

> Source: [Greengrass](src/resources/greengrass.ts)

<details>
<summary><code>associateServiceRoleToAccount(request?: Greengrass.AssociateServiceRoleToAccountRequest, options?: RequestOptions): ApiPromise&lt;AssociateServiceRoleToAccountResponse, Greengrass.AssociateServiceRoleToAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a Greengrass service role with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region. IoT Greengrass uses this role to verify the identity of client devices and manage core device connectivity information. The role must include the AWSGreengrassResourceAccessRolePolicy managed policy or a custom policy that defines equivalent permissions for the IoT Greengrass features that you use. For more information, see Greengrass service role in the IoT Greengrass Version 2 Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.associateServiceRoleToAccount();
  // TODO: Handle 'response' of type AssociateServiceRoleToAccountResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.AssociateServiceRoleToAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.associateServiceRoleToAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssociateServiceRoleToAccountResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GreengrassServiceroleRequest](src/models/greengrass-servicerole-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.associateServiceRoleToAccount(request)`

- **OnSuccess**: <code>[AssociateServiceRoleToAccountResponse](src/models/associate-service-role-to-account-response.ts)</code>
- **OnError**: throws <code>[Greengrass.AssociateServiceRoleToAccountError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.associateServiceRoleToAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssociateServiceRoleToAccountResponse, Greengrass.AssociateServiceRoleToAccountError&gt;</code>, with `result.value` of type <code>[AssociateServiceRoleToAccountResponse](src/models/associate-service-role-to-account-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchAssociateClientDeviceWithCoreDevice(request: Greengrass.BatchAssociateClientDeviceWithCoreDeviceRequest, options?: RequestOptions): ApiPromise&lt;BatchAssociateClientDeviceWithCoreDeviceResponse, Greengrass.BatchAssociateClientDeviceWithCoreDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a list of client devices with a core device. Use this API operation to specify which client devices can discover a core device through cloud discovery. With cloud discovery, client devices connect to IoT Greengrass to retrieve associated core devices' connectivity information and certificates. For more information, see Configure cloud discovery in the IoT Greengrass V2 Developer Guide. Client devices are local IoT devices that connect to and communicate with an IoT Greengrass core device over MQTT. You can connect client devices to a core device to sync MQTT messages and data to Amazon Web Services IoT Core and interact with client devices in Greengrass components. For more information, see Interact with local IoT devices in the IoT Greengrass V2 Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.batchAssociateClientDeviceWithCoreDevice({
    coreDeviceThingName: "some example string",
  });
  // TODO: Handle 'response' of type BatchAssociateClientDeviceWithCoreDeviceResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.BatchAssociateClientDeviceWithCoreDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .batchAssociateClientDeviceWithCoreDevice({ coreDeviceThingName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchAssociateClientDeviceWithCoreDeviceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreDeviceThingName</code> | <code>string</code> | The name of the core device. This is also the name of the IoT thing. |
| <code>body?</code> | <code>[GreengrassV2CoreDevicesAssociateClientDevicesRequest](src/models/greengrass-v2-core-devices-associate-client-devices-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.batchAssociateClientDeviceWithCoreDevice(request)`

- **OnSuccess**: <code>[BatchAssociateClientDeviceWithCoreDeviceResponse](src/models/batch-associate-client-device-with-core-device-response.ts)</code>
- **OnError**: throws <code>[Greengrass.BatchAssociateClientDeviceWithCoreDeviceError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.batchAssociateClientDeviceWithCoreDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchAssociateClientDeviceWithCoreDeviceResponse, Greengrass.BatchAssociateClientDeviceWithCoreDeviceError&gt;</code>, with `result.value` of type <code>[BatchAssociateClientDeviceWithCoreDeviceResponse](src/models/batch-associate-client-device-with-core-device-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDisassociateClientDeviceFromCoreDevice(request: Greengrass.BatchDisassociateClientDeviceFromCoreDeviceRequest, options?: RequestOptions): ApiPromise&lt;BatchDisassociateClientDeviceFromCoreDeviceResponse, Greengrass.BatchDisassociateClientDeviceFromCoreDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a list of client devices from a core device. After you disassociate a client device from a core device, the client device won't be able to use cloud discovery to retrieve the core device's connectivity information and certificates.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.batchDisassociateClientDeviceFromCoreDevice({
    coreDeviceThingName: "some example string",
  });
  // TODO: Handle 'response' of type BatchDisassociateClientDeviceFromCoreDeviceResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.BatchDisassociateClientDeviceFromCoreDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .batchDisassociateClientDeviceFromCoreDevice({ coreDeviceThingName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchDisassociateClientDeviceFromCoreDeviceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreDeviceThingName</code> | <code>string</code> | The name of the core device. This is also the name of the IoT thing. |
| <code>body?</code> | <code>[GreengrassV2CoreDevicesDisassociateClientDevicesRequest](src/models/greengrass-v2-core-devices-disassociate-client-devices-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.batchDisassociateClientDeviceFromCoreDevice(request)`

- **OnSuccess**: <code>[BatchDisassociateClientDeviceFromCoreDeviceResponse](src/models/batch-disassociate-client-device-from-core-device-response.ts)</code>
- **OnError**: throws <code>[Greengrass.BatchDisassociateClientDeviceFromCoreDeviceError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.batchDisassociateClientDeviceFromCoreDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchDisassociateClientDeviceFromCoreDeviceResponse, Greengrass.BatchDisassociateClientDeviceFromCoreDeviceError&gt;</code>, with `result.value` of type <code>[BatchDisassociateClientDeviceFromCoreDeviceResponse](src/models/batch-disassociate-client-device-from-core-device-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelDeployment(request: Greengrass.CancelDeploymentRequest, options?: RequestOptions): ApiPromise&lt;CancelDeploymentResponse, Greengrass.CancelDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a deployment. This operation cancels the deployment for devices that haven't yet received it. If a device already received the deployment, this operation doesn't change anything for that device.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.cancelDeployment({ deploymentId: "some example string" });
  // TODO: Handle 'response' of type CancelDeploymentResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.CancelDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .cancelDeployment({ deploymentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelDeploymentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>deploymentId</code> | <code>string</code> | The ID of the deployment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.cancelDeployment(request)`

- **OnSuccess**: <code>[CancelDeploymentResponse](src/models/cancel-deployment-response.ts)</code>
- **OnError**: throws <code>[Greengrass.CancelDeploymentError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.cancelDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelDeploymentResponse, Greengrass.CancelDeploymentError&gt;</code>, with `result.value` of type <code>[CancelDeploymentResponse](src/models/cancel-deployment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createComponentVersion(request?: Greengrass.CreateComponentVersionRequest, options?: RequestOptions): ApiPromise&lt;CreateComponentVersionResponse, Greengrass.CreateComponentVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a component. Components are software that run on Greengrass core devices. After you develop and test a component on your core device, you can use this operation to upload your component to IoT Greengrass. Then, you can deploy the component to other core devices. You can use this operation to do the following: Create components from recipes Create a component from a recipe, which is a file that defines the component's metadata, parameters, dependencies, lifecycle, artifacts, and platform capability. For more information, see IoT Greengrass component recipe reference in the IoT Greengrass V2 Developer Guide. To create a component from a recipe, specify inlineRecipe when you call this operation. Create components from Lambda functions Create a component from an Lambda function that runs on IoT Greengrass. This creates a recipe and artifacts from the Lambda function's deployment package. You can use this operation to migrate Lambda functions from IoT Greengrass V1 to IoT Greengrass V2. This function accepts Lambda functions in all supported versions of Python, Node.js, and Java runtimes. IoT Greengrass doesn't apply any additional restrictions on deprecated Lambda runtime versi

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.createComponentVersion();
  // TODO: Handle 'response' of type CreateComponentVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.CreateComponentVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.createComponentVersion().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateComponentVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GreengrassV2CreateComponentVersionRequest](src/models/greengrass-v2-create-component-version-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.createComponentVersion(request)`

- **OnSuccess**: <code>[CreateComponentVersionResponse](src/models/create-component-version-response.ts)</code>
- **OnError**: throws <code>[Greengrass.CreateComponentVersionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.createComponentVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateComponentVersionResponse, Greengrass.CreateComponentVersionError&gt;</code>, with `result.value` of type <code>[CreateComponentVersionResponse](src/models/create-component-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createConnectorDefinition(request?: Greengrass.CreateConnectorDefinitionRequest, options?: RequestOptions): ApiPromise&lt;CreateConnectorDefinitionResponse, Greengrass.CreateConnectorDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a connector definition. You may provide the initial version of the connector definition now or use ''CreateConnectorDefinitionVersion'' at a later time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.createConnectorDefinition();
  // TODO: Handle 'response' of type CreateConnectorDefinitionResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.CreateConnectorDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.createConnectorDefinition().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateConnectorDefinitionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmznClientToken?</code> | <code>string</code> | A client token used to correlate requests and responses. |
| <code>body?</code> | <code>[GreengrassDefinitionConnectorsRequest](src/models/greengrass-definition-connectors-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.createConnectorDefinition(request)`

- **OnSuccess**: <code>[CreateConnectorDefinitionResponse](src/models/create-connector-definition-response.ts)</code>
- **OnError**: throws <code>[Greengrass.CreateConnectorDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.createConnectorDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateConnectorDefinitionResponse, Greengrass.CreateConnectorDefinitionError&gt;</code>, with `result.value` of type <code>[CreateConnectorDefinitionResponse](src/models/create-connector-definition-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCoreDefinition(request?: Greengrass.CreateCoreDefinitionRequest, options?: RequestOptions): ApiPromise&lt;CreateCoreDefinitionResponse, Greengrass.CreateCoreDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a core definition. You may provide the initial version of the core definition now or use ''CreateCoreDefinitionVersion'' at a later time. Greengrass groups must each contain exactly one Greengrass core.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.createCoreDefinition();
  // TODO: Handle 'response' of type CreateCoreDefinitionResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.CreateCoreDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.createCoreDefinition().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateCoreDefinitionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmznClientToken?</code> | <code>string</code> | A client token used to correlate requests and responses. |
| <code>body?</code> | <code>[GreengrassDefinitionCoresRequest](src/models/greengrass-definition-cores-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.createCoreDefinition(request)`

- **OnSuccess**: <code>[CreateCoreDefinitionResponse](src/models/create-core-definition-response.ts)</code>
- **OnError**: throws <code>[Greengrass.CreateCoreDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.createCoreDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateCoreDefinitionResponse, Greengrass.CreateCoreDefinitionError&gt;</code>, with `result.value` of type <code>[CreateCoreDefinitionResponse](src/models/create-core-definition-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDeployment(request?: Greengrass.CreateDeploymentRequest, options?: RequestOptions): ApiPromise&lt;CreateDeploymentResponse, Greengrass.CreateDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a continuous deployment for a target, which is a Greengrass core device or group of core devices. When you add a new core device to a group of core devices that has a deployment, IoT Greengrass deploys that group's deployment to the new device. You can define one deployment for each target. When you create a new deployment for a target that has an existing deployment, you replace the previous deployment. IoT Greengrass applies the new deployment to the target devices. Every deployment has a revision number that indicates how many deployment revisions you define for a target. Use this operation to create a new revision of an existing deployment. For more information, see the Create deployments in the IoT Greengrass V2 Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.createDeployment();
  // TODO: Handle 'response' of type CreateDeploymentResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.CreateDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.createDeployment().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDeploymentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GreengrassV2DeploymentsRequest](src/models/greengrass-v2-deployments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.createDeployment(request)`

- **OnSuccess**: <code>[CreateDeploymentResponse](src/models/create-deployment-response.ts)</code>
- **OnError**: throws <code>[Greengrass.CreateDeploymentError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.createDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDeploymentResponse, Greengrass.CreateDeploymentError&gt;</code>, with `result.value` of type <code>[CreateDeploymentResponse](src/models/create-deployment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDeviceDefinition(request?: Greengrass.CreateDeviceDefinitionRequest, options?: RequestOptions): ApiPromise&lt;CreateDeviceDefinitionResponse, Greengrass.CreateDeviceDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a device definition. You may provide the initial version of the device definition now or use ''CreateDeviceDefinitionVersion'' at a later time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.createDeviceDefinition();
  // TODO: Handle 'response' of type CreateDeviceDefinitionResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.CreateDeviceDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.createDeviceDefinition().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDeviceDefinitionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmznClientToken?</code> | <code>string</code> | A client token used to correlate requests and responses. |
| <code>body?</code> | <code>[GreengrassDefinitionDevicesRequest](src/models/greengrass-definition-devices-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.createDeviceDefinition(request)`

- **OnSuccess**: <code>[CreateDeviceDefinitionResponse](src/models/create-device-definition-response.ts)</code>
- **OnError**: throws <code>[Greengrass.CreateDeviceDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.createDeviceDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDeviceDefinitionResponse, Greengrass.CreateDeviceDefinitionError&gt;</code>, with `result.value` of type <code>[CreateDeviceDefinitionResponse](src/models/create-device-definition-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createFunctionDefinition(request?: Greengrass.CreateFunctionDefinitionRequest, options?: RequestOptions): ApiPromise&lt;CreateFunctionDefinitionResponse, Greengrass.CreateFunctionDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Lambda function definition which contains a list of Lambda functions and their configurations to be used in a group. You can create an initial version of the definition by providing a list of Lambda functions and their configurations now, or use ''CreateFunctionDefinitionVersion'' later.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.createFunctionDefinition();
  // TODO: Handle 'response' of type CreateFunctionDefinitionResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.CreateFunctionDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.createFunctionDefinition().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateFunctionDefinitionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmznClientToken?</code> | <code>string</code> | A client token used to correlate requests and responses. |
| <code>body?</code> | <code>[GreengrassDefinitionFunctionsRequest](src/models/greengrass-definition-functions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.createFunctionDefinition(request)`

- **OnSuccess**: <code>[CreateFunctionDefinitionResponse](src/models/create-function-definition-response.ts)</code>
- **OnError**: throws <code>[Greengrass.CreateFunctionDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.createFunctionDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateFunctionDefinitionResponse, Greengrass.CreateFunctionDefinitionError&gt;</code>, with `result.value` of type <code>[CreateFunctionDefinitionResponse](src/models/create-function-definition-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createGroup(request?: Greengrass.CreateGroupRequest, options?: RequestOptions): ApiPromise&lt;CreateGroupResponse, Greengrass.CreateGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a group. You may provide the initial version of the group or use ''CreateGroupVersion'' at a later time. Tip: You can use the ''gg_group_setup'' package (https://github.com/awslabs/aws-greengrass-group-setup) as a library or command-line application to create and deploy Greengrass groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.createGroup();
  // TODO: Handle 'response' of type CreateGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.CreateGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.createGroup().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmznClientToken?</code> | <code>string</code> | A client token used to correlate requests and responses. |
| <code>body?</code> | <code>[GreengrassGroupsRequest](src/models/greengrass-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.createGroup(request)`

- **OnSuccess**: <code>[CreateGroupResponse](src/models/create-group-response.ts)</code>
- **OnError**: throws <code>[Greengrass.CreateGroupError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.createGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateGroupResponse, Greengrass.CreateGroupError&gt;</code>, with `result.value` of type <code>[CreateGroupResponse](src/models/create-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createLoggerDefinition(request?: Greengrass.CreateLoggerDefinitionRequest, options?: RequestOptions): ApiPromise&lt;CreateLoggerDefinitionResponse, Greengrass.CreateLoggerDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a logger definition. You may provide the initial version of the logger definition now or use ''CreateLoggerDefinitionVersion'' at a later time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.createLoggerDefinition();
  // TODO: Handle 'response' of type CreateLoggerDefinitionResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.CreateLoggerDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.createLoggerDefinition().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateLoggerDefinitionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmznClientToken?</code> | <code>string</code> | A client token used to correlate requests and responses. |
| <code>body?</code> | <code>[GreengrassDefinitionLoggersRequest](src/models/greengrass-definition-loggers-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.createLoggerDefinition(request)`

- **OnSuccess**: <code>[CreateLoggerDefinitionResponse](src/models/create-logger-definition-response.ts)</code>
- **OnError**: throws <code>[Greengrass.CreateLoggerDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.createLoggerDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateLoggerDefinitionResponse, Greengrass.CreateLoggerDefinitionError&gt;</code>, with `result.value` of type <code>[CreateLoggerDefinitionResponse](src/models/create-logger-definition-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createResourceDefinition(request?: Greengrass.CreateResourceDefinitionRequest, options?: RequestOptions): ApiPromise&lt;CreateResourceDefinitionResponse, Greengrass.CreateResourceDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a resource definition which contains a list of resources to be used in a group. You can create an initial version of the definition by providing a list of resources now, or use ''CreateResourceDefinitionVersion'' later.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.createResourceDefinition();
  // TODO: Handle 'response' of type CreateResourceDefinitionResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.CreateResourceDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.createResourceDefinition().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateResourceDefinitionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmznClientToken?</code> | <code>string</code> | A client token used to correlate requests and responses. |
| <code>body?</code> | <code>[GreengrassDefinitionResourcesRequest](src/models/greengrass-definition-resources-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.createResourceDefinition(request)`

- **OnSuccess**: <code>[CreateResourceDefinitionResponse](src/models/create-resource-definition-response.ts)</code>
- **OnError**: throws <code>[Greengrass.CreateResourceDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.createResourceDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateResourceDefinitionResponse, Greengrass.CreateResourceDefinitionError&gt;</code>, with `result.value` of type <code>[CreateResourceDefinitionResponse](src/models/create-resource-definition-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSoftwareUpdateJob(request?: Greengrass.CreateSoftwareUpdateJobRequest, options?: RequestOptions): ApiPromise&lt;CreateSoftwareUpdateJobResponse, Greengrass.CreateSoftwareUpdateJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a software update for a core or group of cores (specified as an IoT thing group.) Use this to update the OTA Agent as well as the Greengrass core software. It makes use of the IoT Jobs feature which provides additional commands to manage a Greengrass core software update job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.createSoftwareUpdateJob();
  // TODO: Handle 'response' of type CreateSoftwareUpdateJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.CreateSoftwareUpdateJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.createSoftwareUpdateJob().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSoftwareUpdateJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmznClientToken?</code> | <code>string</code> | A client token used to correlate requests and responses. |
| <code>body?</code> | <code>[GreengrassUpdatesRequest](src/models/greengrass-updates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.createSoftwareUpdateJob(request)`

- **OnSuccess**: <code>[CreateSoftwareUpdateJobResponse](src/models/create-software-update-job-response.ts)</code>
- **OnError**: throws <code>[Greengrass.CreateSoftwareUpdateJobError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.createSoftwareUpdateJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSoftwareUpdateJobResponse, Greengrass.CreateSoftwareUpdateJobError&gt;</code>, with `result.value` of type <code>[CreateSoftwareUpdateJobResponse](src/models/create-software-update-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSubscriptionDefinition(request?: Greengrass.CreateSubscriptionDefinitionRequest, options?: RequestOptions): ApiPromise&lt;CreateSubscriptionDefinitionResponse, Greengrass.CreateSubscriptionDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a subscription definition. You may provide the initial version of the subscription definition now or use ''CreateSubscriptionDefinitionVersion'' at a later time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.createSubscriptionDefinition();
  // TODO: Handle 'response' of type CreateSubscriptionDefinitionResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.CreateSubscriptionDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.createSubscriptionDefinition().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSubscriptionDefinitionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmznClientToken?</code> | <code>string</code> | A client token used to correlate requests and responses. |
| <code>body?</code> | <code>[GreengrassDefinitionSubscriptionsRequest](src/models/greengrass-definition-subscriptions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.createSubscriptionDefinition(request)`

- **OnSuccess**: <code>[CreateSubscriptionDefinitionResponse](src/models/create-subscription-definition-response.ts)</code>
- **OnError**: throws <code>[Greengrass.CreateSubscriptionDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.createSubscriptionDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSubscriptionDefinitionResponse, Greengrass.CreateSubscriptionDefinitionError&gt;</code>, with `result.value` of type <code>[CreateSubscriptionDefinitionResponse](src/models/create-subscription-definition-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteComponent(request: Greengrass.DeleteComponentRequest, options?: RequestOptions): ApiPromise&lt;string, Greengrass.DeleteComponentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a version of a component from IoT Greengrass. This operation deletes the component's recipe and artifacts. As a result, deployments that refer to this component version will fail. If you have deployments that use this component version, you can remove the component from the deployment or update the deployment to use a valid version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.deleteComponent({ arn: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.DeleteComponentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.deleteComponent({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The ARN of the component version. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.deleteComponent(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Greengrass.DeleteComponentError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.deleteComponent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Greengrass.DeleteComponentError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConnectorDefinition(request: Greengrass.DeleteConnectorDefinitionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Greengrass.DeleteConnectorDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a connector definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.deleteConnectorDefinition({
    connectorDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.DeleteConnectorDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .deleteConnectorDefinition({ connectorDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>connectorDefinitionId</code> | <code>string</code> | The ID of the connector definition. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.deleteConnectorDefinition(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Greengrass.DeleteConnectorDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.deleteConnectorDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Greengrass.DeleteConnectorDefinitionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCoreDefinition(request: Greengrass.DeleteCoreDefinitionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Greengrass.DeleteCoreDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a core definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.deleteCoreDefinition({ coreDefinitionId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.DeleteCoreDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .deleteCoreDefinition({ coreDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreDefinitionId</code> | <code>string</code> | The ID of the core definition. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.deleteCoreDefinition(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Greengrass.DeleteCoreDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.deleteCoreDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Greengrass.DeleteCoreDefinitionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCoreDevice(request: Greengrass.DeleteCoreDeviceRequest, options?: RequestOptions): ApiPromise&lt;string, Greengrass.DeleteCoreDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Greengrass core device, which is an IoT thing. This operation removes the core device from the list of core devices. This operation doesn't delete the IoT thing. For more information about how to delete the IoT thing, see DeleteThing in the IoT API Reference.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.deleteCoreDevice({ coreDeviceThingName: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.DeleteCoreDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .deleteCoreDevice({ coreDeviceThingName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreDeviceThingName</code> | <code>string</code> | The name of the core device. This is also the name of the IoT thing. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.deleteCoreDevice(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Greengrass.DeleteCoreDeviceError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.deleteCoreDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Greengrass.DeleteCoreDeviceError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDeployment(request: Greengrass.DeleteDeploymentRequest, options?: RequestOptions): ApiPromise&lt;string, Greengrass.DeleteDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a deployment. To delete an active deployment, you must first cancel it. For more information, see CancelDeployment. Deleting a deployment doesn't affect core devices that run that deployment, because core devices store the deployment's configuration on the device. Additionally, core devices can roll back to a previous deployment that has been deleted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.deleteDeployment({ deploymentId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.DeleteDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .deleteDeployment({ deploymentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>deploymentId</code> | <code>string</code> | The ID of the deployment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.deleteDeployment(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Greengrass.DeleteDeploymentError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.deleteDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Greengrass.DeleteDeploymentError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDeviceDefinition(request: Greengrass.DeleteDeviceDefinitionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Greengrass.DeleteDeviceDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a device definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.deleteDeviceDefinition({
    deviceDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.DeleteDeviceDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .deleteDeviceDefinition({ deviceDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>deviceDefinitionId</code> | <code>string</code> | The ID of the device definition. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.deleteDeviceDefinition(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Greengrass.DeleteDeviceDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.deleteDeviceDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Greengrass.DeleteDeviceDefinitionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFunctionDefinition(request: Greengrass.DeleteFunctionDefinitionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Greengrass.DeleteFunctionDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Lambda function definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.deleteFunctionDefinition({
    functionDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.DeleteFunctionDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .deleteFunctionDefinition({ functionDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>functionDefinitionId</code> | <code>string</code> | The ID of the Lambda function definition. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.deleteFunctionDefinition(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Greengrass.DeleteFunctionDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.deleteFunctionDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Greengrass.DeleteFunctionDefinitionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGroup(request: Greengrass.DeleteGroupRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Greengrass.DeleteGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.deleteGroup({ groupId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.DeleteGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.deleteGroup({ groupId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupId</code> | <code>string</code> | The ID of the Greengrass group. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.deleteGroup(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Greengrass.DeleteGroupError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.deleteGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Greengrass.DeleteGroupError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLoggerDefinition(request: Greengrass.DeleteLoggerDefinitionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Greengrass.DeleteLoggerDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a logger definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.deleteLoggerDefinition({
    loggerDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.DeleteLoggerDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .deleteLoggerDefinition({ loggerDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>loggerDefinitionId</code> | <code>string</code> | The ID of the logger definition. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.deleteLoggerDefinition(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Greengrass.DeleteLoggerDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.deleteLoggerDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Greengrass.DeleteLoggerDefinitionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteResourceDefinition(request: Greengrass.DeleteResourceDefinitionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Greengrass.DeleteResourceDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a resource definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.deleteResourceDefinition({
    resourceDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.DeleteResourceDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .deleteResourceDefinition({ resourceDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceDefinitionId</code> | <code>string</code> | The ID of the resource definition. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.deleteResourceDefinition(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Greengrass.DeleteResourceDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.deleteResourceDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Greengrass.DeleteResourceDefinitionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSubscriptionDefinition(request: Greengrass.DeleteSubscriptionDefinitionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Greengrass.DeleteSubscriptionDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a subscription definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.deleteSubscriptionDefinition({
    subscriptionDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.DeleteSubscriptionDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .deleteSubscriptionDefinition({ subscriptionDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>subscriptionDefinitionId</code> | <code>string</code> | The ID of the subscription definition. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.deleteSubscriptionDefinition(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Greengrass.DeleteSubscriptionDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.deleteSubscriptionDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Greengrass.DeleteSubscriptionDefinitionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeComponent(request: Greengrass.DescribeComponentRequest, options?: RequestOptions): ApiPromise&lt;DescribeComponentResponse, Greengrass.DescribeComponentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves metadata for a version of a component.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.describeComponent({ arn: "some example string" });
  // TODO: Handle 'response' of type DescribeComponentResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.DescribeComponentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.describeComponent({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeComponentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The ARN of the component version. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.describeComponent(request)`

- **OnSuccess**: <code>[DescribeComponentResponse](src/models/describe-component-response.ts)</code>
- **OnError**: throws <code>[Greengrass.DescribeComponentError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.describeComponent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeComponentResponse, Greengrass.DescribeComponentError&gt;</code>, with `result.value` of type <code>[DescribeComponentResponse](src/models/describe-component-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateServiceRoleFromAccount(options?: RequestOptions): ApiPromise&lt;DisassociateServiceRoleFromAccountResponse, Greengrass.DisassociateServiceRoleFromAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates the Greengrass service role from IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region. Without a service role, IoT Greengrass can't verify the identity of client devices or manage core device connectivity information. For more information, see Greengrass service role in the IoT Greengrass Version 2 Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.disassociateServiceRoleFromAccount();
  // TODO: Handle 'response' of type DisassociateServiceRoleFromAccountResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.DisassociateServiceRoleFromAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.disassociateServiceRoleFromAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisassociateServiceRoleFromAccountResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.disassociateServiceRoleFromAccount()`

- **OnSuccess**: <code>[DisassociateServiceRoleFromAccountResponse](src/models/disassociate-service-role-from-account-response.ts)</code>
- **OnError**: throws <code>[Greengrass.DisassociateServiceRoleFromAccountError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.disassociateServiceRoleFromAccount().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisassociateServiceRoleFromAccountResponse, Greengrass.DisassociateServiceRoleFromAccountError&gt;</code>, with `result.value` of type <code>[DisassociateServiceRoleFromAccountResponse](src/models/disassociate-service-role-from-account-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getComponent(request: Greengrass.GetComponentRequest, options?: RequestOptions): ApiPromise&lt;GetComponentResponse, Greengrass.GetComponentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the recipe for a version of a component.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.getComponent({ arn: "some example string" });
  // TODO: Handle 'response' of type GetComponentResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.GetComponentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.getComponent({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetComponentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The ARN of the component version. |
| <code>recipeOutputFormat?</code> | <code>[RecipeOutputFormatGetComponent](src/models/recipe-output-format-get-component.ts)</code> | The format of the recipe. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.getComponent(request)`

- **OnSuccess**: <code>[GetComponentResponse](src/models/get-component-response.ts)</code>
- **OnError**: throws <code>[Greengrass.GetComponentError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.getComponent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetComponentResponse, Greengrass.GetComponentError&gt;</code>, with `result.value` of type <code>[GetComponentResponse](src/models/get-component-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getComponentVersionArtifact(request: Greengrass.GetComponentVersionArtifactRequest, options?: RequestOptions): ApiPromise&lt;GetComponentVersionArtifactResponse, Greengrass.GetComponentVersionArtifactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the pre-signed URL to download a public or a Lambda component artifact. Core devices call this operation to identify the URL that they can use to download an artifact to install.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.getComponentVersionArtifact({
    arn: "some example string",
    artifactName: "some example string",
  });
  // TODO: Handle 'response' of type GetComponentVersionArtifactResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.GetComponentVersionArtifactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .getComponentVersionArtifact({ arn: "some example string", artifactName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetComponentVersionArtifactResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The ARN of the component version. Specify the ARN of a public or a Lambda component version. |
| <code>artifactName</code> | <code>string</code> | The name of the artifact. You can use the GetComponent operation to download the component recipe, which includes the URI of the artifact. The artifact name is the section of the URI after the scheme. For example, in the artifact URI greengrass:SomeArtifact.zip, the artifact name is SomeArtifact.zip. |
| <code>s3EndpointType?</code> | <code>[S3EndpointType](src/models/s3-endpoint-type.ts)</code> | Specifies the endpoint to use when getting Amazon S3 pre-signed URLs. All Amazon Web Services Regions except US East (N. Virginia) use REGIONAL in all cases. In the US East (N. Virginia) Region the default is GLOBAL, but you can change it to REGIONAL with this parameter. |
| <code>xAmzIotEndpointType?</code> | <code>[XAmzIotEndpointType](src/models/xamz-iot-endpoint-type.ts)</code> | Determines if the Amazon S3 URL returned is a FIPS pre-signed URL endpoint. Specify fips if you want the returned Amazon S3 pre-signed URL to point to an Amazon S3 FIPS endpoint. If you don't specify a value, the default is standard. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.getComponentVersionArtifact(request)`

- **OnSuccess**: <code>[GetComponentVersionArtifactResponse](src/models/get-component-version-artifact-response.ts)</code>
- **OnError**: throws <code>[Greengrass.GetComponentVersionArtifactError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.getComponentVersionArtifact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetComponentVersionArtifactResponse, Greengrass.GetComponentVersionArtifactError&gt;</code>, with `result.value` of type <code>[GetComponentVersionArtifactResponse](src/models/get-component-version-artifact-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConnectivityInfo(request: Greengrass.GetConnectivityInfoRequest, options?: RequestOptions): ApiPromise&lt;GetConnectivityInfoResponse, Greengrass.GetConnectivityInfoError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves connectivity information for a Greengrass core device. Connectivity information includes endpoints and ports where client devices can connect to an MQTT broker on the core device. When a client device calls the IoT Greengrass discovery API, IoT Greengrass returns connectivity information for all of the core devices where the client device can connect. For more information, see Connect client devices to core devices in the IoT Greengrass Version 2 Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.getConnectivityInfo({ thingName: "some example string" });
  // TODO: Handle 'response' of type GetConnectivityInfoResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.GetConnectivityInfoError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .getConnectivityInfo({ thingName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetConnectivityInfoResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingName</code> | <code>string</code> | The name of the core device. This is also the name of the IoT thing. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.getConnectivityInfo(request)`

- **OnSuccess**: <code>[GetConnectivityInfoResponse](src/models/get-connectivity-info-response.ts)</code>
- **OnError**: throws <code>[Greengrass.GetConnectivityInfoError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.getConnectivityInfo(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetConnectivityInfoResponse, Greengrass.GetConnectivityInfoError&gt;</code>, with `result.value` of type <code>[GetConnectivityInfoResponse](src/models/get-connectivity-info-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConnectivityInfo1(request: Greengrass.GetConnectivityInfo1Request, options?: RequestOptions): ApiPromise&lt;GreengrassGetConnectivityInfoResponse, Greengrass.GetConnectivityInfo1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the connectivity information for a core.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.getConnectivityInfo1({ thingName: "some example string" });
  // TODO: Handle 'response' of type GreengrassGetConnectivityInfoResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.GetConnectivityInfo1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .getConnectivityInfo1({ thingName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GreengrassGetConnectivityInfoResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingName</code> | <code>string</code> | The thing name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.getConnectivityInfo1(request)`

- **OnSuccess**: <code>[GreengrassGetConnectivityInfoResponse](src/models/greengrass-get-connectivity-info-response.ts)</code>
- **OnError**: throws <code>[Greengrass.GetConnectivityInfo1Error](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.getConnectivityInfo1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GreengrassGetConnectivityInfoResponse, Greengrass.GetConnectivityInfo1Error&gt;</code>, with `result.value` of type <code>[GreengrassGetConnectivityInfoResponse](src/models/greengrass-get-connectivity-info-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConnectorDefinition(request: Greengrass.GetConnectorDefinitionRequest, options?: RequestOptions): ApiPromise&lt;GetConnectorDefinitionResponse, Greengrass.GetConnectorDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a connector definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.getConnectorDefinition({
    connectorDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type GetConnectorDefinitionResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.GetConnectorDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .getConnectorDefinition({ connectorDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetConnectorDefinitionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>connectorDefinitionId</code> | <code>string</code> | The ID of the connector definition. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.getConnectorDefinition(request)`

- **OnSuccess**: <code>[GetConnectorDefinitionResponse](src/models/get-connector-definition-response.ts)</code>
- **OnError**: throws <code>[Greengrass.GetConnectorDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.getConnectorDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetConnectorDefinitionResponse, Greengrass.GetConnectorDefinitionError&gt;</code>, with `result.value` of type <code>[GetConnectorDefinitionResponse](src/models/get-connector-definition-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCoreDefinition(request: Greengrass.GetCoreDefinitionRequest, options?: RequestOptions): ApiPromise&lt;GetCoreDefinitionResponse, Greengrass.GetCoreDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a core definition version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.getCoreDefinition({ coreDefinitionId: "some example string" });
  // TODO: Handle 'response' of type GetCoreDefinitionResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.GetCoreDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .getCoreDefinition({ coreDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCoreDefinitionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreDefinitionId</code> | <code>string</code> | The ID of the core definition. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.getCoreDefinition(request)`

- **OnSuccess**: <code>[GetCoreDefinitionResponse](src/models/get-core-definition-response.ts)</code>
- **OnError**: throws <code>[Greengrass.GetCoreDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.getCoreDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCoreDefinitionResponse, Greengrass.GetCoreDefinitionError&gt;</code>, with `result.value` of type <code>[GetCoreDefinitionResponse](src/models/get-core-definition-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCoreDevice(request: Greengrass.GetCoreDeviceRequest, options?: RequestOptions): ApiPromise&lt;GetCoreDeviceResponse, Greengrass.GetCoreDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves metadata for a Greengrass core device. IoT Greengrass relies on individual devices to send status updates to the Amazon Web Services Cloud. If the IoT Greengrass Core software isn't running on the device, or if device isn't connected to the Amazon Web Services Cloud, then the reported status of that device might not reflect its current status. The status timestamp indicates when the device status was last updated. Core devices send status updates at the following times: When the IoT Greengrass Core software starts When the core device receives a deployment from the Amazon Web Services Cloud When the status of any component on the core device becomes BROKEN At a regular interval that you can configure, which defaults to 24 hours For IoT Greengrass Core v2.7.0, the core device sends status updates upon local deployment and cloud deployment

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.getCoreDevice({ coreDeviceThingName: "some example string" });
  // TODO: Handle 'response' of type GetCoreDeviceResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.GetCoreDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .getCoreDevice({ coreDeviceThingName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCoreDeviceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreDeviceThingName</code> | <code>string</code> | The name of the core device. This is also the name of the IoT thing. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.getCoreDevice(request)`

- **OnSuccess**: <code>[GetCoreDeviceResponse](src/models/get-core-device-response.ts)</code>
- **OnError**: throws <code>[Greengrass.GetCoreDeviceError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.getCoreDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCoreDeviceResponse, Greengrass.GetCoreDeviceError&gt;</code>, with `result.value` of type <code>[GetCoreDeviceResponse](src/models/get-core-device-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDeployment(request: Greengrass.GetDeploymentRequest, options?: RequestOptions): ApiPromise&lt;GetDeploymentResponse, Greengrass.GetDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a deployment. Deployments define the components that run on Greengrass core devices.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.getDeployment({ deploymentId: "some example string" });
  // TODO: Handle 'response' of type GetDeploymentResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.GetDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.getDeployment({ deploymentId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDeploymentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>deploymentId</code> | <code>string</code> | The ID of the deployment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.getDeployment(request)`

- **OnSuccess**: <code>[GetDeploymentResponse](src/models/get-deployment-response.ts)</code>
- **OnError**: throws <code>[Greengrass.GetDeploymentError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.getDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDeploymentResponse, Greengrass.GetDeploymentError&gt;</code>, with `result.value` of type <code>[GetDeploymentResponse](src/models/get-deployment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDeviceDefinition(request: Greengrass.GetDeviceDefinitionRequest, options?: RequestOptions): ApiPromise&lt;GetDeviceDefinitionResponse, Greengrass.GetDeviceDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a device definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.getDeviceDefinition({ deviceDefinitionId: "some example string" });
  // TODO: Handle 'response' of type GetDeviceDefinitionResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.GetDeviceDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .getDeviceDefinition({ deviceDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDeviceDefinitionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>deviceDefinitionId</code> | <code>string</code> | The ID of the device definition. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.getDeviceDefinition(request)`

- **OnSuccess**: <code>[GetDeviceDefinitionResponse](src/models/get-device-definition-response.ts)</code>
- **OnError**: throws <code>[Greengrass.GetDeviceDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.getDeviceDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDeviceDefinitionResponse, Greengrass.GetDeviceDefinitionError&gt;</code>, with `result.value` of type <code>[GetDeviceDefinitionResponse](src/models/get-device-definition-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFunctionDefinition(request: Greengrass.GetFunctionDefinitionRequest, options?: RequestOptions): ApiPromise&lt;GetFunctionDefinitionResponse, Greengrass.GetFunctionDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a Lambda function definition, including its creation time and latest version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.getFunctionDefinition({
    functionDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type GetFunctionDefinitionResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.GetFunctionDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .getFunctionDefinition({ functionDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFunctionDefinitionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>functionDefinitionId</code> | <code>string</code> | The ID of the Lambda function definition. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.getFunctionDefinition(request)`

- **OnSuccess**: <code>[GetFunctionDefinitionResponse](src/models/get-function-definition-response.ts)</code>
- **OnError**: throws <code>[Greengrass.GetFunctionDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.getFunctionDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFunctionDefinitionResponse, Greengrass.GetFunctionDefinitionError&gt;</code>, with `result.value` of type <code>[GetFunctionDefinitionResponse](src/models/get-function-definition-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGroup(request: Greengrass.GetGroupRequest, options?: RequestOptions): ApiPromise&lt;GetGroupResponse, Greengrass.GetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.getGroup({ groupId: "some example string" });
  // TODO: Handle 'response' of type GetGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.GetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.getGroup({ groupId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupId</code> | <code>string</code> | The ID of the Greengrass group. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.getGroup(request)`

- **OnSuccess**: <code>[GetGroupResponse](src/models/get-group-response.ts)</code>
- **OnError**: throws <code>[Greengrass.GetGroupError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.getGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetGroupResponse, Greengrass.GetGroupError&gt;</code>, with `result.value` of type <code>[GetGroupResponse](src/models/get-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLoggerDefinition(request: Greengrass.GetLoggerDefinitionRequest, options?: RequestOptions): ApiPromise&lt;GetLoggerDefinitionResponse, Greengrass.GetLoggerDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a logger definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.getLoggerDefinition({ loggerDefinitionId: "some example string" });
  // TODO: Handle 'response' of type GetLoggerDefinitionResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.GetLoggerDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .getLoggerDefinition({ loggerDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetLoggerDefinitionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>loggerDefinitionId</code> | <code>string</code> | The ID of the logger definition. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.getLoggerDefinition(request)`

- **OnSuccess**: <code>[GetLoggerDefinitionResponse](src/models/get-logger-definition-response.ts)</code>
- **OnError**: throws <code>[Greengrass.GetLoggerDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.getLoggerDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetLoggerDefinitionResponse, Greengrass.GetLoggerDefinitionError&gt;</code>, with `result.value` of type <code>[GetLoggerDefinitionResponse](src/models/get-logger-definition-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResourceDefinition(request: Greengrass.GetResourceDefinitionRequest, options?: RequestOptions): ApiPromise&lt;GetResourceDefinitionResponse, Greengrass.GetResourceDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a resource definition, including its creation time and latest version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.getResourceDefinition({
    resourceDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type GetResourceDefinitionResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.GetResourceDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .getResourceDefinition({ resourceDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetResourceDefinitionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceDefinitionId</code> | <code>string</code> | The ID of the resource definition. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.getResourceDefinition(request)`

- **OnSuccess**: <code>[GetResourceDefinitionResponse](src/models/get-resource-definition-response.ts)</code>
- **OnError**: throws <code>[Greengrass.GetResourceDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.getResourceDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetResourceDefinitionResponse, Greengrass.GetResourceDefinitionError&gt;</code>, with `result.value` of type <code>[GetResourceDefinitionResponse](src/models/get-resource-definition-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getServiceRoleForAccount(options?: RequestOptions): ApiPromise&lt;GetServiceRoleForAccountResponse, Greengrass.GetServiceRoleForAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the service role associated with IoT Greengrass for your Amazon Web Services account in this Amazon Web Services Region. IoT Greengrass uses this role to verify the identity of client devices and manage core device connectivity information. For more information, see Greengrass service role in the IoT Greengrass Version 2 Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.getServiceRoleForAccount();
  // TODO: Handle 'response' of type GetServiceRoleForAccountResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.GetServiceRoleForAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.getServiceRoleForAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetServiceRoleForAccountResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.getServiceRoleForAccount()`

- **OnSuccess**: <code>[GetServiceRoleForAccountResponse](src/models/get-service-role-for-account-response.ts)</code>
- **OnError**: throws <code>[Greengrass.GetServiceRoleForAccountError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.getServiceRoleForAccount().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetServiceRoleForAccountResponse, Greengrass.GetServiceRoleForAccountError&gt;</code>, with `result.value` of type <code>[GetServiceRoleForAccountResponse](src/models/get-service-role-for-account-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSubscriptionDefinition(request: Greengrass.GetSubscriptionDefinitionRequest, options?: RequestOptions): ApiPromise&lt;GetSubscriptionDefinitionResponse, Greengrass.GetSubscriptionDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a subscription definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.getSubscriptionDefinition({
    subscriptionDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type GetSubscriptionDefinitionResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.GetSubscriptionDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .getSubscriptionDefinition({ subscriptionDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSubscriptionDefinitionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>subscriptionDefinitionId</code> | <code>string</code> | The ID of the subscription definition. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.getSubscriptionDefinition(request)`

- **OnSuccess**: <code>[GetSubscriptionDefinitionResponse](src/models/get-subscription-definition-response.ts)</code>
- **OnError**: throws <code>[Greengrass.GetSubscriptionDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.getSubscriptionDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSubscriptionDefinitionResponse, Greengrass.GetSubscriptionDefinitionError&gt;</code>, with `result.value` of type <code>[GetSubscriptionDefinitionResponse](src/models/get-subscription-definition-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBulkDeployments(request?: Greengrass.ListBulkDeploymentsRequest, options?: RequestOptions): ApiPromise&lt;ListBulkDeploymentsResponse, Greengrass.ListBulkDeploymentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of bulk deployments.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.listBulkDeployments();
  // TODO: Handle 'response' of type ListBulkDeploymentsResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.ListBulkDeploymentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.listBulkDeployments().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListBulkDeploymentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>string</code> | The maximum number of results to be returned per request. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.listBulkDeployments(request)`

- **OnSuccess**: <code>[ListBulkDeploymentsResponse](src/models/list-bulk-deployments-response.ts)</code>
- **OnError**: throws <code>[Greengrass.ListBulkDeploymentsError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.listBulkDeployments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListBulkDeploymentsResponse, Greengrass.ListBulkDeploymentsError&gt;</code>, with `result.value` of type <code>[ListBulkDeploymentsResponse](src/models/list-bulk-deployments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listClientDevicesAssociatedWithCoreDevice(request: Greengrass.ListClientDevicesAssociatedWithCoreDeviceRequest, options?: RequestOptions): ApiPromise&lt;ListClientDevicesAssociatedWithCoreDeviceResponse, Greengrass.ListClientDevicesAssociatedWithCoreDeviceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of client devices that are associated with a core device.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.listClientDevicesAssociatedWithCoreDevice({
    coreDeviceThingName: "some example string",
  });
  // TODO: Handle 'response' of type ListClientDevicesAssociatedWithCoreDeviceResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.ListClientDevicesAssociatedWithCoreDeviceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .listClientDevicesAssociatedWithCoreDevice({ coreDeviceThingName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListClientDevicesAssociatedWithCoreDeviceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreDeviceThingName</code> | <code>string</code> | The name of the core device. This is also the name of the IoT thing. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to be returned per paginated request. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.listClientDevicesAssociatedWithCoreDevice(request)`

- **OnSuccess**: <code>[ListClientDevicesAssociatedWithCoreDeviceResponse](src/models/list-client-devices-associated-with-core-device-response.ts)</code>
- **OnError**: throws <code>[Greengrass.ListClientDevicesAssociatedWithCoreDeviceError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.listClientDevicesAssociatedWithCoreDevice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListClientDevicesAssociatedWithCoreDeviceResponse, Greengrass.ListClientDevicesAssociatedWithCoreDeviceError&gt;</code>, with `result.value` of type <code>[ListClientDevicesAssociatedWithCoreDeviceResponse](src/models/list-client-devices-associated-with-core-device-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listComponentVersions(request: Greengrass.ListComponentVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListComponentVersionsResponse, Greengrass.ListComponentVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of all versions for a component. Greater versions are listed first.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.listComponentVersions({ arn: "some example string" });
  // TODO: Handle 'response' of type ListComponentVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.ListComponentVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.listComponentVersions({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListComponentVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The ARN of the component. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to be returned per paginated request. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.listComponentVersions(request)`

- **OnSuccess**: <code>[ListComponentVersionsResponse](src/models/list-component-versions-response.ts)</code>
- **OnError**: throws <code>[Greengrass.ListComponentVersionsError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.listComponentVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListComponentVersionsResponse, Greengrass.ListComponentVersionsError&gt;</code>, with `result.value` of type <code>[ListComponentVersionsResponse](src/models/list-component-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listComponents(request?: Greengrass.ListComponentsRequest, options?: RequestOptions): ApiPromise&lt;ListComponentsResponse, Greengrass.ListComponentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of component summaries. This list includes components that you have permission to view.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.listComponents();
  // TODO: Handle 'response' of type ListComponentsResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.ListComponentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.listComponents().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListComponentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>scope?</code> | <code>[Scope](src/models/scope.ts)</code> | The scope of the components to list. Default: PRIVATE |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to be returned per paginated request. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.listComponents(request)`

- **OnSuccess**: <code>[ListComponentsResponse](src/models/list-components-response.ts)</code>
- **OnError**: throws <code>[Greengrass.ListComponentsError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.listComponents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListComponentsResponse, Greengrass.ListComponentsError&gt;</code>, with `result.value` of type <code>[ListComponentsResponse](src/models/list-components-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listConnectorDefinitions(request?: Greengrass.ListConnectorDefinitionsRequest, options?: RequestOptions): ApiPromise&lt;ListConnectorDefinitionsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of connector definitions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.listConnectorDefinitions();
  // TODO: Handle 'response' of type ListConnectorDefinitionsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.listConnectorDefinitions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListConnectorDefinitionsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>string</code> | The maximum number of results to be returned per request. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.listConnectorDefinitions(request)`

- **OnSuccess**: <code>[ListConnectorDefinitionsResponse](src/models/list-connector-definitions-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.greengrass.listConnectorDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListConnectorDefinitionsResponse, ApiError&gt;</code>, with `result.value` of type <code>[ListConnectorDefinitionsResponse](src/models/list-connector-definitions-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCoreDefinitions(request?: Greengrass.ListCoreDefinitionsRequest, options?: RequestOptions): ApiPromise&lt;ListCoreDefinitionsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of core definitions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.listCoreDefinitions();
  // TODO: Handle 'response' of type ListCoreDefinitionsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.listCoreDefinitions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCoreDefinitionsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>string</code> | The maximum number of results to be returned per request. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.listCoreDefinitions(request)`

- **OnSuccess**: <code>[ListCoreDefinitionsResponse](src/models/list-core-definitions-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.greengrass.listCoreDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCoreDefinitionsResponse, ApiError&gt;</code>, with `result.value` of type <code>[ListCoreDefinitionsResponse](src/models/list-core-definitions-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCoreDevices(request?: Greengrass.ListCoreDevicesRequest, options?: RequestOptions): ApiPromise&lt;ListCoreDevicesResponse, Greengrass.ListCoreDevicesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of Greengrass core devices. IoT Greengrass relies on individual devices to send status updates to the Amazon Web Services Cloud. If the IoT Greengrass Core software isn't running on the device, or if device isn't connected to the Amazon Web Services Cloud, then the reported status of that device might not reflect its current status. The status timestamp indicates when the device status was last updated. Core devices send status updates at the following times: When the IoT Greengrass Core software starts When the core device receives a deployment from the Amazon Web Services Cloud For Greengrass nucleus 2.12.2 and earlier, the core device sends status updates when the status of any component on the core device becomes ERRORED or BROKEN. For Greengrass nucleus 2.12.3 and later, the core device sends status updates when the status of any component on the core device becomes ERRORED, BROKEN, RUNNING, or FINISHED. At a regular interval that you can configure, which defaults to 24 hours For IoT Greengrass Core v2.7.0, the core device sends status updates upon local deployment and cloud deployment

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.listCoreDevices();
  // TODO: Handle 'response' of type ListCoreDevicesResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.ListCoreDevicesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.listCoreDevices().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCoreDevicesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingGroupArn?</code> | <code>string</code> | The ARN of the IoT thing group by which to filter. If you specify this parameter, the list includes only core devices that have successfully deployed a deployment that targets the thing group. When you remove a core device from a thing group, the list continues to include that core device. |
| <code>status?</code> | <code>[StatusListCoreDevices](src/models/status-list-core-devices.ts)</code> | The core device status by which to filter. If you specify this parameter, the list includes only core devices that have this status. Choose one of the following options: HEALTHY – The IoT Greengrass Core software and all components run on the core device without issue. UNHEALTHY – The IoT Greengrass Core software or a component is in a failed state on the core device. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to be returned per paginated request. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>runtime?</code> | <code>string</code> | The runtime to be used by the core device. The runtime can be: aws_nucleus_classic aws_nucleus_lite |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.listCoreDevices(request)`

- **OnSuccess**: <code>[ListCoreDevicesResponse](src/models/list-core-devices-response.ts)</code>
- **OnError**: throws <code>[Greengrass.ListCoreDevicesError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.listCoreDevices(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCoreDevicesResponse, Greengrass.ListCoreDevicesError&gt;</code>, with `result.value` of type <code>[ListCoreDevicesResponse](src/models/list-core-devices-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDeployments(request?: Greengrass.ListDeploymentsRequest, options?: RequestOptions): ApiPromise&lt;ListDeploymentsResponse, Greengrass.ListDeploymentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of deployments.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.listDeployments();
  // TODO: Handle 'response' of type ListDeploymentsResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.ListDeploymentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.listDeployments().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDeploymentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>targetArn?</code> | <code>string</code> | The ARN of the target IoT thing or thing group. |
| <code>historyFilter?</code> | <code>[HistoryFilter](src/models/history-filter.ts)</code> | The filter for the list of deployments. Choose one of the following options: ALL – The list includes all deployments. LATEST_ONLY – The list includes only the latest revision of each deployment. Default: LATEST_ONLY |
| <code>parentTargetArn?</code> | <code>string</code> | The parent deployment's target ARN within a subdeployment. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to be returned per paginated request. Default: 50 |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.listDeployments(request)`

- **OnSuccess**: <code>[ListDeploymentsResponse](src/models/list-deployments-response.ts)</code>
- **OnError**: throws <code>[Greengrass.ListDeploymentsError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.listDeployments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDeploymentsResponse, Greengrass.ListDeploymentsError&gt;</code>, with `result.value` of type <code>[ListDeploymentsResponse](src/models/list-deployments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDeviceDefinitions(request?: Greengrass.ListDeviceDefinitionsRequest, options?: RequestOptions): ApiPromise&lt;ListDeviceDefinitionsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of device definitions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.listDeviceDefinitions();
  // TODO: Handle 'response' of type ListDeviceDefinitionsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.listDeviceDefinitions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDeviceDefinitionsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>string</code> | The maximum number of results to be returned per request. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.listDeviceDefinitions(request)`

- **OnSuccess**: <code>[ListDeviceDefinitionsResponse](src/models/list-device-definitions-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.greengrass.listDeviceDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDeviceDefinitionsResponse, ApiError&gt;</code>, with `result.value` of type <code>[ListDeviceDefinitionsResponse](src/models/list-device-definitions-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEffectiveDeployments(request: Greengrass.ListEffectiveDeploymentsRequest, options?: RequestOptions): ApiPromise&lt;ListEffectiveDeploymentsResponse, Greengrass.ListEffectiveDeploymentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of deployment jobs that IoT Greengrass sends to Greengrass core devices.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.listEffectiveDeployments({
    coreDeviceThingName: "some example string",
  });
  // TODO: Handle 'response' of type ListEffectiveDeploymentsResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.ListEffectiveDeploymentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .listEffectiveDeployments({ coreDeviceThingName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEffectiveDeploymentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreDeviceThingName</code> | <code>string</code> | The name of the core device. This is also the name of the IoT thing. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to be returned per paginated request. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.listEffectiveDeployments(request)`

- **OnSuccess**: <code>[ListEffectiveDeploymentsResponse](src/models/list-effective-deployments-response.ts)</code>
- **OnError**: throws <code>[Greengrass.ListEffectiveDeploymentsError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.listEffectiveDeployments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEffectiveDeploymentsResponse, Greengrass.ListEffectiveDeploymentsError&gt;</code>, with `result.value` of type <code>[ListEffectiveDeploymentsResponse](src/models/list-effective-deployments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFunctionDefinitions(request?: Greengrass.ListFunctionDefinitionsRequest, options?: RequestOptions): ApiPromise&lt;ListFunctionDefinitionsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of Lambda function definitions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.listFunctionDefinitions();
  // TODO: Handle 'response' of type ListFunctionDefinitionsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.listFunctionDefinitions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFunctionDefinitionsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>string</code> | The maximum number of results to be returned per request. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.listFunctionDefinitions(request)`

- **OnSuccess**: <code>[ListFunctionDefinitionsResponse](src/models/list-function-definitions-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.greengrass.listFunctionDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFunctionDefinitionsResponse, ApiError&gt;</code>, with `result.value` of type <code>[ListFunctionDefinitionsResponse](src/models/list-function-definitions-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGroups(request?: Greengrass.ListGroupsRequest, options?: RequestOptions): ApiPromise&lt;ListGroupsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.listGroups();
  // TODO: Handle 'response' of type ListGroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.listGroups().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListGroupsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>string</code> | The maximum number of results to be returned per request. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.listGroups(request)`

- **OnSuccess**: <code>[ListGroupsResponse](src/models/list-groups-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.greengrass.listGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListGroupsResponse, ApiError&gt;</code>, with `result.value` of type <code>[ListGroupsResponse](src/models/list-groups-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInstalledComponents(request: Greengrass.ListInstalledComponentsRequest, options?: RequestOptions): ApiPromise&lt;ListInstalledComponentsResponse, Greengrass.ListInstalledComponentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of the components that a Greengrass core device runs. By default, this list doesn't include components that are deployed as dependencies of other components. To include dependencies in the response, set the topologyFilter parameter to ALL. IoT Greengrass relies on individual devices to send status updates to the Amazon Web Services Cloud. If the IoT Greengrass Core software isn't running on the device, or if device isn't connected to the Amazon Web Services Cloud, then the reported status of that device might not reflect its current status. The status timestamp indicates when the device status was last updated. Core devices send status updates at the following times: When the IoT Greengrass Core software starts When the core device receives a deployment from the Amazon Web Services Cloud When the status of any component on the core device becomes BROKEN At a regular interval that you can configure, which defaults to 24 hours For IoT Greengrass Core v2.7.0, the core device sends status updates upon local deployment and cloud deployment

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.listInstalledComponents({
    coreDeviceThingName: "some example string",
  });
  // TODO: Handle 'response' of type ListInstalledComponentsResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.ListInstalledComponentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .listInstalledComponents({ coreDeviceThingName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListInstalledComponentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreDeviceThingName</code> | <code>string</code> | The name of the core device. This is also the name of the IoT thing. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to be returned per paginated request. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>topologyFilter?</code> | <code>[TopologyFilter](src/models/topology-filter.ts)</code> | The filter for the list of components. Choose from the following options: ALL – The list includes all components installed on the core device. ROOT – The list includes only root components, which are components that you specify in a deployment. When you choose this option, the list doesn't include components that the core device installs as dependencies of other components. Default: ROOT |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.listInstalledComponents(request)`

- **OnSuccess**: <code>[ListInstalledComponentsResponse](src/models/list-installed-components-response.ts)</code>
- **OnError**: throws <code>[Greengrass.ListInstalledComponentsError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.listInstalledComponents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListInstalledComponentsResponse, Greengrass.ListInstalledComponentsError&gt;</code>, with `result.value` of type <code>[ListInstalledComponentsResponse](src/models/list-installed-components-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLoggerDefinitions(request?: Greengrass.ListLoggerDefinitionsRequest, options?: RequestOptions): ApiPromise&lt;ListLoggerDefinitionsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of logger definitions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.listLoggerDefinitions();
  // TODO: Handle 'response' of type ListLoggerDefinitionsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.listLoggerDefinitions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListLoggerDefinitionsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>string</code> | The maximum number of results to be returned per request. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.listLoggerDefinitions(request)`

- **OnSuccess**: <code>[ListLoggerDefinitionsResponse](src/models/list-logger-definitions-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.greengrass.listLoggerDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListLoggerDefinitionsResponse, ApiError&gt;</code>, with `result.value` of type <code>[ListLoggerDefinitionsResponse](src/models/list-logger-definitions-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listResourceDefinitions(request?: Greengrass.ListResourceDefinitionsRequest, options?: RequestOptions): ApiPromise&lt;ListResourceDefinitionsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of resource definitions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.listResourceDefinitions();
  // TODO: Handle 'response' of type ListResourceDefinitionsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.listResourceDefinitions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListResourceDefinitionsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>string</code> | The maximum number of results to be returned per request. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.listResourceDefinitions(request)`

- **OnSuccess**: <code>[ListResourceDefinitionsResponse](src/models/list-resource-definitions-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.greengrass.listResourceDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListResourceDefinitionsResponse, ApiError&gt;</code>, with `result.value` of type <code>[ListResourceDefinitionsResponse](src/models/list-resource-definitions-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSubscriptionDefinitions(request?: Greengrass.ListSubscriptionDefinitionsRequest, options?: RequestOptions): ApiPromise&lt;ListSubscriptionDefinitionsResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of subscription definitions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.listSubscriptionDefinitions();
  // TODO: Handle 'response' of type ListSubscriptionDefinitionsResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.listSubscriptionDefinitions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSubscriptionDefinitionsResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>string</code> | The maximum number of results to be returned per request. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.listSubscriptionDefinitions(request)`

- **OnSuccess**: <code>[ListSubscriptionDefinitionsResponse](src/models/list-subscription-definitions-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.greengrass.listSubscriptionDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSubscriptionDefinitionsResponse, ApiError&gt;</code>, with `result.value` of type <code>[ListSubscriptionDefinitionsResponse](src/models/list-subscription-definitions-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resolveComponentCandidates(request?: Greengrass.ResolveComponentCandidatesRequest, options?: RequestOptions): ApiPromise&lt;ResolveComponentCandidatesResponse, Greengrass.ResolveComponentCandidatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of components that meet the component, version, and platform requirements of a deployment. Greengrass core devices call this operation when they receive a deployment to identify the components to install. This operation identifies components that meet all dependency requirements for a deployment. If the requirements conflict, then this operation returns an error and the deployment fails. For example, this occurs if component A requires version >2.0.0 and component B requires version of a component dependency. When you specify the component candidates to resolve, IoT Greengrass compares each component's digest from the core device with the component's digest in the Amazon Web Services Cloud. If the digests don't match, then IoT Greengrass specifies to use the version from the Amazon Web Services Cloud. To use this operation, you must use the data plane API endpoint and authenticate with an IoT device certificate. For more information, see IoT Greengrass endpoints and quotas.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.resolveComponentCandidates();
  // TODO: Handle 'response' of type ResolveComponentCandidatesResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.ResolveComponentCandidatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.resolveComponentCandidates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ResolveComponentCandidatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GreengrassV2ResolveComponentCandidatesRequest](src/models/greengrass-v2-resolve-component-candidates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.resolveComponentCandidates(request)`

- **OnSuccess**: <code>[ResolveComponentCandidatesResponse](src/models/resolve-component-candidates-response.ts)</code>
- **OnError**: throws <code>[Greengrass.ResolveComponentCandidatesError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.resolveComponentCandidates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ResolveComponentCandidatesResponse, Greengrass.ResolveComponentCandidatesError&gt;</code>, with `result.value` of type <code>[ResolveComponentCandidatesResponse](src/models/resolve-component-candidates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startBulkDeployment(request?: Greengrass.StartBulkDeploymentRequest, options?: RequestOptions): ApiPromise&lt;StartBulkDeploymentResponse, Greengrass.StartBulkDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deploys multiple groups in one operation. This action starts the bulk deployment of a specified set of group versions. Each group version deployment will be triggered with an adaptive rate that has a fixed upper limit. We recommend that you include an ''X-Amzn-Client-Token'' token in every ''StartBulkDeployment'' request. These requests are idempotent with respect to the token and the request parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.startBulkDeployment();
  // TODO: Handle 'response' of type StartBulkDeploymentResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.StartBulkDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.startBulkDeployment().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartBulkDeploymentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmznClientToken?</code> | <code>string</code> | A client token used to correlate requests and responses. |
| <code>body?</code> | <code>[GreengrassBulkDeploymentsRequest](src/models/greengrass-bulk-deployments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.startBulkDeployment(request)`

- **OnSuccess**: <code>[StartBulkDeploymentResponse](src/models/start-bulk-deployment-response.ts)</code>
- **OnError**: throws <code>[Greengrass.StartBulkDeploymentError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.startBulkDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartBulkDeploymentResponse, Greengrass.StartBulkDeploymentError&gt;</code>, with `result.value` of type <code>[StartBulkDeploymentResponse](src/models/start-bulk-deployment-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateConnectivityInfo(request: Greengrass.UpdateConnectivityInfoRequest, options?: RequestOptions): ApiPromise&lt;UpdateConnectivityInfoResponse, Greengrass.UpdateConnectivityInfoError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates connectivity information for a Greengrass core device. Connectivity information includes endpoints and ports where client devices can connect to an MQTT broker on the core device. When a client device calls the IoT Greengrass discovery API, IoT Greengrass returns connectivity information for all of the core devices where the client device can connect. For more information, see Connect client devices to core devices in the IoT Greengrass Version 2 Developer Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.updateConnectivityInfo({ thingName: "some example string" });
  // TODO: Handle 'response' of type UpdateConnectivityInfoResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.UpdateConnectivityInfoError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .updateConnectivityInfo({ thingName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateConnectivityInfoResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingName</code> | <code>string</code> | The name of the core device. This is also the name of the IoT thing. |
| <code>body?</code> | <code>[GreengrassThingsConnectivityInfoRequest](src/models/greengrass-things-connectivity-info-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.updateConnectivityInfo(request)`

- **OnSuccess**: <code>[UpdateConnectivityInfoResponse](src/models/update-connectivity-info-response.ts)</code>
- **OnError**: throws <code>[Greengrass.UpdateConnectivityInfoError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.updateConnectivityInfo(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateConnectivityInfoResponse, Greengrass.UpdateConnectivityInfoError&gt;</code>, with `result.value` of type <code>[UpdateConnectivityInfoResponse](src/models/update-connectivity-info-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateConnectivityInfo1(request: Greengrass.UpdateConnectivityInfo1Request, options?: RequestOptions): ApiPromise&lt;GreengrassUpdateConnectivityInfoResponse, Greengrass.UpdateConnectivityInfo1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the connectivity information for the core. Any devices that belong to the group which has this core will receive this information in order to find the location of the core and connect to it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.updateConnectivityInfo1({ thingName: "some example string" });
  // TODO: Handle 'response' of type GreengrassUpdateConnectivityInfoResponse
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.UpdateConnectivityInfo1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .updateConnectivityInfo1({ thingName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GreengrassUpdateConnectivityInfoResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingName</code> | <code>string</code> | The thing name. |
| <code>body?</code> | <code>[GreengrassThingsConnectivityInfoRequestUpdateConnectivityInfo](src/models/greengrass-things-connectivity-info-request-update-connectivity-info.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.updateConnectivityInfo1(request)`

- **OnSuccess**: <code>[GreengrassUpdateConnectivityInfoResponse](src/models/greengrass-update-connectivity-info-response.ts)</code>
- **OnError**: throws <code>[Greengrass.UpdateConnectivityInfo1Error](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.updateConnectivityInfo1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GreengrassUpdateConnectivityInfoResponse, Greengrass.UpdateConnectivityInfo1Error&gt;</code>, with `result.value` of type <code>[GreengrassUpdateConnectivityInfoResponse](src/models/greengrass-update-connectivity-info-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateConnectorDefinition(request: Greengrass.UpdateConnectorDefinitionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Greengrass.UpdateConnectorDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a connector definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.updateConnectorDefinition({
    connectorDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.UpdateConnectorDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .updateConnectorDefinition({ connectorDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>connectorDefinitionId</code> | <code>string</code> | The ID of the connector definition. |
| <code>body?</code> | <code>[GreengrassDefinitionConnectorsRequestUpdateConnectorDefinition](src/models/greengrass-definition-connectors-request-update-connector-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.updateConnectorDefinition(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Greengrass.UpdateConnectorDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.updateConnectorDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Greengrass.UpdateConnectorDefinitionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCoreDefinition(request: Greengrass.UpdateCoreDefinitionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Greengrass.UpdateCoreDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a core definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.updateCoreDefinition({ coreDefinitionId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.UpdateCoreDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .updateCoreDefinition({ coreDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreDefinitionId</code> | <code>string</code> | The ID of the core definition. |
| <code>body?</code> | <code>[GreengrassDefinitionCoresRequestUpdateCoreDefinition](src/models/greengrass-definition-cores-request-update-core-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.updateCoreDefinition(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Greengrass.UpdateCoreDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.updateCoreDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Greengrass.UpdateCoreDefinitionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDeviceDefinition(request: Greengrass.UpdateDeviceDefinitionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Greengrass.UpdateDeviceDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a device definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.updateDeviceDefinition({
    deviceDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.UpdateDeviceDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .updateDeviceDefinition({ deviceDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>deviceDefinitionId</code> | <code>string</code> | The ID of the device definition. |
| <code>body?</code> | <code>[GreengrassDefinitionDevicesRequestUpdateDeviceDefinition](src/models/greengrass-definition-devices-request-update-device-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.updateDeviceDefinition(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Greengrass.UpdateDeviceDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.updateDeviceDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Greengrass.UpdateDeviceDefinitionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFunctionDefinition(request: Greengrass.UpdateFunctionDefinitionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Greengrass.UpdateFunctionDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a Lambda function definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.updateFunctionDefinition({
    functionDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.UpdateFunctionDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .updateFunctionDefinition({ functionDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>functionDefinitionId</code> | <code>string</code> | The ID of the Lambda function definition. |
| <code>body?</code> | <code>[GreengrassDefinitionFunctionsRequestUpdateFunctionDefinition](src/models/greengrass-definition-functions-request-update-function-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.updateFunctionDefinition(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Greengrass.UpdateFunctionDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.updateFunctionDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Greengrass.UpdateFunctionDefinitionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGroup(request: Greengrass.UpdateGroupRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Greengrass.UpdateGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.updateGroup({ groupId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.UpdateGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass.updateGroup({ groupId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupId</code> | <code>string</code> | The ID of the Greengrass group. |
| <code>body?</code> | <code>[GreengrassGroupsRequestUpdateGroup](src/models/greengrass-groups-request-update-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.updateGroup(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Greengrass.UpdateGroupError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.updateGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Greengrass.UpdateGroupError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLoggerDefinition(request: Greengrass.UpdateLoggerDefinitionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Greengrass.UpdateLoggerDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a logger definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.updateLoggerDefinition({
    loggerDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.UpdateLoggerDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .updateLoggerDefinition({ loggerDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>loggerDefinitionId</code> | <code>string</code> | The ID of the logger definition. |
| <code>body?</code> | <code>[GreengrassDefinitionLoggersRequestUpdateLoggerDefinition](src/models/greengrass-definition-loggers-request-update-logger-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.updateLoggerDefinition(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Greengrass.UpdateLoggerDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.updateLoggerDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Greengrass.UpdateLoggerDefinitionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateResourceDefinition(request: Greengrass.UpdateResourceDefinitionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Greengrass.UpdateResourceDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a resource definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.updateResourceDefinition({
    resourceDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.UpdateResourceDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .updateResourceDefinition({ resourceDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceDefinitionId</code> | <code>string</code> | The ID of the resource definition. |
| <code>body?</code> | <code>[GreengrassDefinitionResourcesRequestUpdateResourceDefinition](src/models/greengrass-definition-resources-request-update-resource-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.updateResourceDefinition(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Greengrass.UpdateResourceDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.updateResourceDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Greengrass.UpdateResourceDefinitionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSubscriptionDefinition(request: Greengrass.UpdateSubscriptionDefinitionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Greengrass.UpdateSubscriptionDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a subscription definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.greengrass.updateSubscriptionDefinition({
    subscriptionDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Greengrass.UpdateSubscriptionDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.greengrass
  .updateSubscriptionDefinition({ subscriptionDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>subscriptionDefinitionId</code> | <code>string</code> | The ID of the subscription definition. |
| <code>body?</code> | <code>[GreengrassDefinitionSubscriptionsRequestUpdateSubscriptionDefinition](src/models/greengrass-definition-subscriptions-request-update-subscription-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.greengrass.updateSubscriptionDefinition(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Greengrass.UpdateSubscriptionDefinitionError](src/resources/greengrass.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.greengrass.updateSubscriptionDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Greengrass.UpdateSubscriptionDefinitionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>getBulkDeploymentStatus(request: Operations.GetBulkDeploymentStatusRequest, options?: RequestOptions): ApiPromise&lt;GetBulkDeploymentStatusResponse, Operations.GetBulkDeploymentStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the status of a bulk deployment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getBulkDeploymentStatus({
    bulkDeploymentId: "some example string",
  });
  // TODO: Handle 'response' of type GetBulkDeploymentStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetBulkDeploymentStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getBulkDeploymentStatus({ bulkDeploymentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetBulkDeploymentStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>bulkDeploymentId</code> | <code>string</code> | The ID of the bulk deployment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getBulkDeploymentStatus(request)`

- **OnSuccess**: <code>[GetBulkDeploymentStatusResponse](src/models/get-bulk-deployment-status-response.ts)</code>
- **OnError**: throws <code>[Operations.GetBulkDeploymentStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getBulkDeploymentStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetBulkDeploymentStatusResponse, Operations.GetBulkDeploymentStatusError&gt;</code>, with `result.value` of type <code>[GetBulkDeploymentStatusResponse](src/models/get-bulk-deployment-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDeploymentStatus(request: Operations.GetDeploymentStatusRequest, options?: RequestOptions): ApiPromise&lt;GetDeploymentStatusResponse, Operations.GetDeploymentStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the status of a deployment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getDeploymentStatus({
    deploymentId: "some example string",
    groupId: "some example string",
  });
  // TODO: Handle 'response' of type GetDeploymentStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetDeploymentStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getDeploymentStatus({ deploymentId: "some example string", groupId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDeploymentStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>deploymentId</code> | <code>string</code> | The ID of the deployment. |
| <code>groupId</code> | <code>string</code> | The ID of the Greengrass group. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getDeploymentStatus(request)`

- **OnSuccess**: <code>[GetDeploymentStatusResponse](src/models/get-deployment-status-response.ts)</code>
- **OnError**: throws <code>[Operations.GetDeploymentStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getDeploymentStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDeploymentStatusResponse, Operations.GetDeploymentStatusError&gt;</code>, with `result.value` of type <code>[GetDeploymentStatusResponse](src/models/get-deployment-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getThingRuntimeConfiguration(request: Operations.GetThingRuntimeConfigurationRequest, options?: RequestOptions): ApiPromise&lt;GetThingRuntimeConfigurationResponse, Operations.GetThingRuntimeConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the runtime configuration of a thing.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getThingRuntimeConfiguration({ thingName: "some example string" });
  // TODO: Handle 'response' of type GetThingRuntimeConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetThingRuntimeConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getThingRuntimeConfiguration({ thingName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetThingRuntimeConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingName</code> | <code>string</code> | The thing name. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getThingRuntimeConfiguration(request)`

- **OnSuccess**: <code>[GetThingRuntimeConfigurationResponse](src/models/get-thing-runtime-configuration-response.ts)</code>
- **OnError**: throws <code>[Operations.GetThingRuntimeConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getThingRuntimeConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetThingRuntimeConfigurationResponse, Operations.GetThingRuntimeConfigurationError&gt;</code>, with `result.value` of type <code>[GetThingRuntimeConfigurationResponse](src/models/get-thing-runtime-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBulkDeploymentDetailedReports(request: Operations.ListBulkDeploymentDetailedReportsRequest, options?: RequestOptions): ApiPromise&lt;ListBulkDeploymentDetailedReportsResponse, Operations.ListBulkDeploymentDetailedReportsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a paginated list of the deployments that have been started in a bulk deployment operation, and their current deployment status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listBulkDeploymentDetailedReports({
    bulkDeploymentId: "some example string",
  });
  // TODO: Handle 'response' of type ListBulkDeploymentDetailedReportsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListBulkDeploymentDetailedReportsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listBulkDeploymentDetailedReports({ bulkDeploymentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListBulkDeploymentDetailedReportsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>bulkDeploymentId</code> | <code>string</code> | The ID of the bulk deployment. |
| <code>maxResults?</code> | <code>string</code> | The maximum number of results to be returned per request. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listBulkDeploymentDetailedReports(request)`

- **OnSuccess**: <code>[ListBulkDeploymentDetailedReportsResponse](src/models/list-bulk-deployment-detailed-reports-response.ts)</code>
- **OnError**: throws <code>[Operations.ListBulkDeploymentDetailedReportsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listBulkDeploymentDetailedReports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListBulkDeploymentDetailedReportsResponse, Operations.ListBulkDeploymentDetailedReportsError&gt;</code>, with `result.value` of type <code>[ListBulkDeploymentDetailedReportsResponse](src/models/list-bulk-deployment-detailed-reports-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resetDeployments(request: Operations.ResetDeploymentsRequest, options?: RequestOptions): ApiPromise&lt;ResetDeploymentsResponse, Operations.ResetDeploymentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Resets a group's deployments.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.resetDeployments({ groupId: "some example string" });
  // TODO: Handle 'response' of type ResetDeploymentsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ResetDeploymentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.resetDeployments({ groupId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ResetDeploymentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupId</code> | <code>string</code> | The ID of the Greengrass group. |
| <code>xAmznClientToken?</code> | <code>string</code> | A client token used to correlate requests and responses. |
| <code>body?</code> | <code>[GreengrassGroupsDeploymentsResetRequest](src/models/greengrass-groups-deployments-reset-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.resetDeployments(request)`

- **OnSuccess**: <code>[ResetDeploymentsResponse](src/models/reset-deployments-response.ts)</code>
- **OnError**: throws <code>[Operations.ResetDeploymentsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.resetDeployments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ResetDeploymentsResponse, Operations.ResetDeploymentsError&gt;</code>, with `result.value` of type <code>[ResetDeploymentsResponse](src/models/reset-deployments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopBulkDeployment(request: Operations.StopBulkDeploymentRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.StopBulkDeploymentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops the execution of a bulk deployment. This action returns a status of ''Stopping'' until the deployment is stopped. You cannot start a new bulk deployment while a previous deployment is in the ''Stopping'' state. This action doesn't rollback completed deployments or cancel pending deployments.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.stopBulkDeployment({ bulkDeploymentId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.StopBulkDeploymentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .stopBulkDeployment({ bulkDeploymentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>bulkDeploymentId</code> | <code>string</code> | The ID of the bulk deployment. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.stopBulkDeployment(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.StopBulkDeploymentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.stopBulkDeployment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.StopBulkDeploymentError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateThingRuntimeConfiguration(request: Operations.UpdateThingRuntimeConfigurationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.UpdateThingRuntimeConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the runtime configuration of a thing.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateThingRuntimeConfiguration({
    thingName: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateThingRuntimeConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateThingRuntimeConfiguration({ thingName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>thingName</code> | <code>string</code> | The thing name. |
| <code>body?</code> | <code>[GreengrassThingsRuntimeconfigRequest](src/models/greengrass-things-runtimeconfig-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateThingRuntimeConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.UpdateThingRuntimeConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateThingRuntimeConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.UpdateThingRuntimeConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Role

> Source: [Role](src/resources/role.ts)

<details>
<summary><code>associateRoleToGroup(request: Role.AssociateRoleToGroupRequest, options?: RequestOptions): ApiPromise&lt;AssociateRoleToGroupResponse, Role.AssociateRoleToGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a role with a group. Your Greengrass core will use the role to access AWS cloud services. The role's permissions should allow Greengrass core Lambda functions to perform actions against the cloud.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.role.associateRoleToGroup({ groupId: "some example string" });
  // TODO: Handle 'response' of type AssociateRoleToGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type Role.AssociateRoleToGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.role.associateRoleToGroup({ groupId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssociateRoleToGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupId</code> | <code>string</code> | The ID of the Greengrass group. |
| <code>body?</code> | <code>[GreengrassGroupsRoleRequest](src/models/greengrass-groups-role-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.role.associateRoleToGroup(request)`

- **OnSuccess**: <code>[AssociateRoleToGroupResponse](src/models/associate-role-to-group-response.ts)</code>
- **OnError**: throws <code>[Role.AssociateRoleToGroupError](src/resources/role.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.role.associateRoleToGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssociateRoleToGroupResponse, Role.AssociateRoleToGroupError&gt;</code>, with `result.value` of type <code>[AssociateRoleToGroupResponse](src/models/associate-role-to-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateRoleFromGroup(request: Role.DisassociateRoleFromGroupRequest, options?: RequestOptions): ApiPromise&lt;DisassociateRoleFromGroupResponse, Role.DisassociateRoleFromGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates the role from a group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.role.disassociateRoleFromGroup({ groupId: "some example string" });
  // TODO: Handle 'response' of type DisassociateRoleFromGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type Role.DisassociateRoleFromGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.role.disassociateRoleFromGroup({ groupId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisassociateRoleFromGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupId</code> | <code>string</code> | The ID of the Greengrass group. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.role.disassociateRoleFromGroup(request)`

- **OnSuccess**: <code>[DisassociateRoleFromGroupResponse](src/models/disassociate-role-from-group-response.ts)</code>
- **OnError**: throws <code>[Role.DisassociateRoleFromGroupError](src/resources/role.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.role.disassociateRoleFromGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisassociateRoleFromGroupResponse, Role.DisassociateRoleFromGroupError&gt;</code>, with `result.value` of type <code>[DisassociateRoleFromGroupResponse](src/models/disassociate-role-from-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAssociatedRole(request: Role.GetAssociatedRoleRequest, options?: RequestOptions): ApiPromise&lt;GetAssociatedRoleResponse, Role.GetAssociatedRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the role associated with a particular group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.role.getAssociatedRole({ groupId: "some example string" });
  // TODO: Handle 'response' of type GetAssociatedRoleResponse
} catch (err) {
  // TODO: Handle 'err' of type Role.GetAssociatedRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.role.getAssociatedRole({ groupId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAssociatedRoleResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupId</code> | <code>string</code> | The ID of the Greengrass group. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.role.getAssociatedRole(request)`

- **OnSuccess**: <code>[GetAssociatedRoleResponse](src/models/get-associated-role-response.ts)</code>
- **OnError**: throws <code>[Role.GetAssociatedRoleError](src/resources/role.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.role.getAssociatedRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAssociatedRoleResponse, Role.GetAssociatedRoleError&gt;</code>, with `result.value` of type <code>[GetAssociatedRoleResponse](src/models/get-associated-role-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the list of tags for an IoT Greengrass resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource1(request: Tags.ListTagsForResource1Request, options?: RequestOptions): ApiPromise&lt;GreengrassListTagsForResourceResponse, Tags.ListTagsForResource1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of resource tags for a resource arn.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource1({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type GreengrassListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResource1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource1({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GreengrassListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource1(request)`

- **OnSuccess**: <code>[GreengrassListTagsForResourceResponse](src/models/greengrass-list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResource1Error](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GreengrassListTagsForResourceResponse, Tags.ListTagsForResource1Error&gt;</code>, with `result.value` of type <code>[GreengrassListTagsForResourceResponse](src/models/greengrass-list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds tags to an IoT Greengrass resource. If a tag already exists for the resource, this operation updates the tag's value.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource to tag. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource1(request: Tags.TagResource1Request, options?: RequestOptions): ApiPromise&lt;string, Tags.TagResource1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds tags to a Greengrass resource. Valid resources are 'Group', 'ConnectorDefinition', 'CoreDefinition', 'DeviceDefinition', 'FunctionDefinition', 'LoggerDefinition', 'SubscriptionDefinition', 'ResourceDefinition', and 'BulkDeployment'.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource1({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResource1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource1({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |
| <code>body?</code> | <code>[GreengrassListTagsForResourceResponse](src/models/greengrass-list-tags-for-resource-response.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource1(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Tags.TagResource1Error](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Tags.TagResource1Error&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a tag from an IoT Greengrass resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource to untag. |
| <code>tagKeys</code> | <code>string[]</code> | A list of keys for tags to remove from the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource1(request: Tags.UntagResource1Request, options?: RequestOptions): ApiPromise&lt;string, Tags.UntagResource1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Remove resource tags from a Greengrass Resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource1({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResource1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource1({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |
| <code>tagKeys</code> | <code>string[]</code> | An array of tag keys to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource1(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Tags.UntagResource1Error](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Tags.UntagResource1Error&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Versions

> Source: [Versions](src/resources/versions.ts)

<details>
<summary><code>createConnectorDefinitionVersion(request: Versions.CreateConnectorDefinitionVersionRequest, options?: RequestOptions): ApiPromise&lt;CreateConnectorDefinitionVersionResponse, Versions.CreateConnectorDefinitionVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a version of a connector definition which has already been defined.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.createConnectorDefinitionVersion({
    connectorDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type CreateConnectorDefinitionVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.CreateConnectorDefinitionVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .createConnectorDefinitionVersion({ connectorDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateConnectorDefinitionVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>connectorDefinitionId</code> | <code>string</code> | The ID of the connector definition. |
| <code>xAmznClientToken?</code> | <code>string</code> | A client token used to correlate requests and responses. |
| <code>body?</code> | <code>[ConnectorDefinitionVersion](src/models/connector-definition-version.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.createConnectorDefinitionVersion(request)`

- **OnSuccess**: <code>[CreateConnectorDefinitionVersionResponse](src/models/create-connector-definition-version-response.ts)</code>
- **OnError**: throws <code>[Versions.CreateConnectorDefinitionVersionError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.createConnectorDefinitionVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateConnectorDefinitionVersionResponse, Versions.CreateConnectorDefinitionVersionError&gt;</code>, with `result.value` of type <code>[CreateConnectorDefinitionVersionResponse](src/models/create-connector-definition-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCoreDefinitionVersion(request: Versions.CreateCoreDefinitionVersionRequest, options?: RequestOptions): ApiPromise&lt;CreateCoreDefinitionVersionResponse, Versions.CreateCoreDefinitionVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a version of a core definition that has already been defined. Greengrass groups must each contain exactly one Greengrass core.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.createCoreDefinitionVersion({
    coreDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type CreateCoreDefinitionVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.CreateCoreDefinitionVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .createCoreDefinitionVersion({ coreDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateCoreDefinitionVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreDefinitionId</code> | <code>string</code> | The ID of the core definition. |
| <code>xAmznClientToken?</code> | <code>string</code> | A client token used to correlate requests and responses. |
| <code>body?</code> | <code>[CoreDefinitionVersion](src/models/core-definition-version.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.createCoreDefinitionVersion(request)`

- **OnSuccess**: <code>[CreateCoreDefinitionVersionResponse](src/models/create-core-definition-version-response.ts)</code>
- **OnError**: throws <code>[Versions.CreateCoreDefinitionVersionError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.createCoreDefinitionVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateCoreDefinitionVersionResponse, Versions.CreateCoreDefinitionVersionError&gt;</code>, with `result.value` of type <code>[CreateCoreDefinitionVersionResponse](src/models/create-core-definition-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDeviceDefinitionVersion(request: Versions.CreateDeviceDefinitionVersionRequest, options?: RequestOptions): ApiPromise&lt;CreateDeviceDefinitionVersionResponse, Versions.CreateDeviceDefinitionVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a version of a device definition that has already been defined.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.createDeviceDefinitionVersion({
    deviceDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type CreateDeviceDefinitionVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.CreateDeviceDefinitionVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .createDeviceDefinitionVersion({ deviceDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDeviceDefinitionVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>deviceDefinitionId</code> | <code>string</code> | The ID of the device definition. |
| <code>xAmznClientToken?</code> | <code>string</code> | A client token used to correlate requests and responses. |
| <code>body?</code> | <code>[DeviceDefinitionVersion](src/models/device-definition-version.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.createDeviceDefinitionVersion(request)`

- **OnSuccess**: <code>[CreateDeviceDefinitionVersionResponse](src/models/create-device-definition-version-response.ts)</code>
- **OnError**: throws <code>[Versions.CreateDeviceDefinitionVersionError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.createDeviceDefinitionVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDeviceDefinitionVersionResponse, Versions.CreateDeviceDefinitionVersionError&gt;</code>, with `result.value` of type <code>[CreateDeviceDefinitionVersionResponse](src/models/create-device-definition-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createFunctionDefinitionVersion(request: Versions.CreateFunctionDefinitionVersionRequest, options?: RequestOptions): ApiPromise&lt;CreateFunctionDefinitionVersionResponse, Versions.CreateFunctionDefinitionVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a version of a Lambda function definition that has already been defined.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.createFunctionDefinitionVersion({
    functionDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type CreateFunctionDefinitionVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.CreateFunctionDefinitionVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .createFunctionDefinitionVersion({ functionDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateFunctionDefinitionVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>functionDefinitionId</code> | <code>string</code> | The ID of the Lambda function definition. |
| <code>xAmznClientToken?</code> | <code>string</code> | A client token used to correlate requests and responses. |
| <code>body?</code> | <code>[FunctionDefinitionVersion](src/models/function-definition-version.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.createFunctionDefinitionVersion(request)`

- **OnSuccess**: <code>[CreateFunctionDefinitionVersionResponse](src/models/create-function-definition-version-response.ts)</code>
- **OnError**: throws <code>[Versions.CreateFunctionDefinitionVersionError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.createFunctionDefinitionVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateFunctionDefinitionVersionResponse, Versions.CreateFunctionDefinitionVersionError&gt;</code>, with `result.value` of type <code>[CreateFunctionDefinitionVersionResponse](src/models/create-function-definition-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createGroupVersion(request: Versions.CreateGroupVersionRequest, options?: RequestOptions): ApiPromise&lt;CreateGroupVersionResponse, Versions.CreateGroupVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a version of a group which has already been defined.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.createGroupVersion({ groupId: "some example string" });
  // TODO: Handle 'response' of type CreateGroupVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.CreateGroupVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions.createGroupVersion({ groupId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateGroupVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupId</code> | <code>string</code> | The ID of the Greengrass group. |
| <code>xAmznClientToken?</code> | <code>string</code> | A client token used to correlate requests and responses. |
| <code>body?</code> | <code>[GroupVersion](src/models/group-version.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.createGroupVersion(request)`

- **OnSuccess**: <code>[CreateGroupVersionResponse](src/models/create-group-version-response.ts)</code>
- **OnError**: throws <code>[Versions.CreateGroupVersionError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.createGroupVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateGroupVersionResponse, Versions.CreateGroupVersionError&gt;</code>, with `result.value` of type <code>[CreateGroupVersionResponse](src/models/create-group-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createLoggerDefinitionVersion(request: Versions.CreateLoggerDefinitionVersionRequest, options?: RequestOptions): ApiPromise&lt;CreateLoggerDefinitionVersionResponse, Versions.CreateLoggerDefinitionVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a version of a logger definition that has already been defined.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.createLoggerDefinitionVersion({
    loggerDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type CreateLoggerDefinitionVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.CreateLoggerDefinitionVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .createLoggerDefinitionVersion({ loggerDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateLoggerDefinitionVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>loggerDefinitionId</code> | <code>string</code> | The ID of the logger definition. |
| <code>xAmznClientToken?</code> | <code>string</code> | A client token used to correlate requests and responses. |
| <code>body?</code> | <code>[LoggerDefinitionVersion](src/models/logger-definition-version.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.createLoggerDefinitionVersion(request)`

- **OnSuccess**: <code>[CreateLoggerDefinitionVersionResponse](src/models/create-logger-definition-version-response.ts)</code>
- **OnError**: throws <code>[Versions.CreateLoggerDefinitionVersionError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.createLoggerDefinitionVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateLoggerDefinitionVersionResponse, Versions.CreateLoggerDefinitionVersionError&gt;</code>, with `result.value` of type <code>[CreateLoggerDefinitionVersionResponse](src/models/create-logger-definition-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createResourceDefinitionVersion(request: Versions.CreateResourceDefinitionVersionRequest, options?: RequestOptions): ApiPromise&lt;CreateResourceDefinitionVersionResponse, Versions.CreateResourceDefinitionVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a version of a resource definition that has already been defined.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.createResourceDefinitionVersion({
    resourceDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type CreateResourceDefinitionVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.CreateResourceDefinitionVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .createResourceDefinitionVersion({ resourceDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateResourceDefinitionVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceDefinitionId</code> | <code>string</code> | The ID of the resource definition. |
| <code>xAmznClientToken?</code> | <code>string</code> | A client token used to correlate requests and responses. |
| <code>body?</code> | <code>[ResourceDefinitionVersion](src/models/resource-definition-version.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.createResourceDefinitionVersion(request)`

- **OnSuccess**: <code>[CreateResourceDefinitionVersionResponse](src/models/create-resource-definition-version-response.ts)</code>
- **OnError**: throws <code>[Versions.CreateResourceDefinitionVersionError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.createResourceDefinitionVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateResourceDefinitionVersionResponse, Versions.CreateResourceDefinitionVersionError&gt;</code>, with `result.value` of type <code>[CreateResourceDefinitionVersionResponse](src/models/create-resource-definition-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSubscriptionDefinitionVersion(request: Versions.CreateSubscriptionDefinitionVersionRequest, options?: RequestOptions): ApiPromise&lt;CreateSubscriptionDefinitionVersionResponse, Versions.CreateSubscriptionDefinitionVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a version of a subscription definition which has already been defined.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.createSubscriptionDefinitionVersion({
    subscriptionDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type CreateSubscriptionDefinitionVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.CreateSubscriptionDefinitionVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .createSubscriptionDefinitionVersion({ subscriptionDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSubscriptionDefinitionVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>subscriptionDefinitionId</code> | <code>string</code> | The ID of the subscription definition. |
| <code>xAmznClientToken?</code> | <code>string</code> | A client token used to correlate requests and responses. |
| <code>body?</code> | <code>[SubscriptionDefinitionVersion](src/models/subscription-definition-version.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.createSubscriptionDefinitionVersion(request)`

- **OnSuccess**: <code>[CreateSubscriptionDefinitionVersionResponse](src/models/create-subscription-definition-version-response.ts)</code>
- **OnError**: throws <code>[Versions.CreateSubscriptionDefinitionVersionError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.createSubscriptionDefinitionVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSubscriptionDefinitionVersionResponse, Versions.CreateSubscriptionDefinitionVersionError&gt;</code>, with `result.value` of type <code>[CreateSubscriptionDefinitionVersionResponse](src/models/create-subscription-definition-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConnectorDefinitionVersion(request: Versions.GetConnectorDefinitionVersionRequest, options?: RequestOptions): ApiPromise&lt;GetConnectorDefinitionVersionResponse, Versions.GetConnectorDefinitionVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a connector definition version, including the connectors that the version contains. Connectors are prebuilt modules that interact with local infrastructure, device protocols, AWS, and other cloud services.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.getConnectorDefinitionVersion({
    connectorDefinitionId: "some example string",
    connectorDefinitionVersionId: "some example string",
  });
  // TODO: Handle 'response' of type GetConnectorDefinitionVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.GetConnectorDefinitionVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .getConnectorDefinitionVersion({
    connectorDefinitionId: "some example string",
    connectorDefinitionVersionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetConnectorDefinitionVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>connectorDefinitionId</code> | <code>string</code> | The ID of the connector definition. |
| <code>connectorDefinitionVersionId</code> | <code>string</code> | The ID of the connector definition version. This value maps to the ''Version'' property of the corresponding ''VersionInformation'' object, which is returned by ''ListConnectorDefinitionVersions'' requests. If the version is the last one that was associated with a connector definition, the value also maps to the ''LatestVersion'' property of the corresponding ''DefinitionInformation'' object. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.getConnectorDefinitionVersion(request)`

- **OnSuccess**: <code>[GetConnectorDefinitionVersionResponse](src/models/get-connector-definition-version-response.ts)</code>
- **OnError**: throws <code>[Versions.GetConnectorDefinitionVersionError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.getConnectorDefinitionVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetConnectorDefinitionVersionResponse, Versions.GetConnectorDefinitionVersionError&gt;</code>, with `result.value` of type <code>[GetConnectorDefinitionVersionResponse](src/models/get-connector-definition-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCoreDefinitionVersion(request: Versions.GetCoreDefinitionVersionRequest, options?: RequestOptions): ApiPromise&lt;GetCoreDefinitionVersionResponse, Versions.GetCoreDefinitionVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a core definition version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.getCoreDefinitionVersion({
    coreDefinitionId: "some example string",
    coreDefinitionVersionId: "some example string",
  });
  // TODO: Handle 'response' of type GetCoreDefinitionVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.GetCoreDefinitionVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .getCoreDefinitionVersion({
    coreDefinitionId: "some example string",
    coreDefinitionVersionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCoreDefinitionVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreDefinitionId</code> | <code>string</code> | The ID of the core definition. |
| <code>coreDefinitionVersionId</code> | <code>string</code> | The ID of the core definition version. This value maps to the ''Version'' property of the corresponding ''VersionInformation'' object, which is returned by ''ListCoreDefinitionVersions'' requests. If the version is the last one that was associated with a core definition, the value also maps to the ''LatestVersion'' property of the corresponding ''DefinitionInformation'' object. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.getCoreDefinitionVersion(request)`

- **OnSuccess**: <code>[GetCoreDefinitionVersionResponse](src/models/get-core-definition-version-response.ts)</code>
- **OnError**: throws <code>[Versions.GetCoreDefinitionVersionError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.getCoreDefinitionVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCoreDefinitionVersionResponse, Versions.GetCoreDefinitionVersionError&gt;</code>, with `result.value` of type <code>[GetCoreDefinitionVersionResponse](src/models/get-core-definition-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDeviceDefinitionVersion(request: Versions.GetDeviceDefinitionVersionRequest, options?: RequestOptions): ApiPromise&lt;GetDeviceDefinitionVersionResponse, Versions.GetDeviceDefinitionVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a device definition version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.getDeviceDefinitionVersion({
    deviceDefinitionId: "some example string",
    deviceDefinitionVersionId: "some example string",
  });
  // TODO: Handle 'response' of type GetDeviceDefinitionVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.GetDeviceDefinitionVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .getDeviceDefinitionVersion({
    deviceDefinitionId: "some example string",
    deviceDefinitionVersionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDeviceDefinitionVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>deviceDefinitionId</code> | <code>string</code> | The ID of the device definition. |
| <code>deviceDefinitionVersionId</code> | <code>string</code> | The ID of the device definition version. This value maps to the ''Version'' property of the corresponding ''VersionInformation'' object, which is returned by ''ListDeviceDefinitionVersions'' requests. If the version is the last one that was associated with a device definition, the value also maps to the ''LatestVersion'' property of the corresponding ''DefinitionInformation'' object. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.getDeviceDefinitionVersion(request)`

- **OnSuccess**: <code>[GetDeviceDefinitionVersionResponse](src/models/get-device-definition-version-response.ts)</code>
- **OnError**: throws <code>[Versions.GetDeviceDefinitionVersionError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.getDeviceDefinitionVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDeviceDefinitionVersionResponse, Versions.GetDeviceDefinitionVersionError&gt;</code>, with `result.value` of type <code>[GetDeviceDefinitionVersionResponse](src/models/get-device-definition-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFunctionDefinitionVersion(request: Versions.GetFunctionDefinitionVersionRequest, options?: RequestOptions): ApiPromise&lt;GetFunctionDefinitionVersionResponse, Versions.GetFunctionDefinitionVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a Lambda function definition version, including which Lambda functions are included in the version and their configurations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.getFunctionDefinitionVersion({
    functionDefinitionId: "some example string",
    functionDefinitionVersionId: "some example string",
  });
  // TODO: Handle 'response' of type GetFunctionDefinitionVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.GetFunctionDefinitionVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .getFunctionDefinitionVersion({
    functionDefinitionId: "some example string",
    functionDefinitionVersionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFunctionDefinitionVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>functionDefinitionId</code> | <code>string</code> | The ID of the Lambda function definition. |
| <code>functionDefinitionVersionId</code> | <code>string</code> | The ID of the function definition version. This value maps to the ''Version'' property of the corresponding ''VersionInformation'' object, which is returned by ''ListFunctionDefinitionVersions'' requests. If the version is the last one that was associated with a function definition, the value also maps to the ''LatestVersion'' property of the corresponding ''DefinitionInformation'' object. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.getFunctionDefinitionVersion(request)`

- **OnSuccess**: <code>[GetFunctionDefinitionVersionResponse](src/models/get-function-definition-version-response.ts)</code>
- **OnError**: throws <code>[Versions.GetFunctionDefinitionVersionError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.getFunctionDefinitionVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFunctionDefinitionVersionResponse, Versions.GetFunctionDefinitionVersionError&gt;</code>, with `result.value` of type <code>[GetFunctionDefinitionVersionResponse](src/models/get-function-definition-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGroupVersion(request: Versions.GetGroupVersionRequest, options?: RequestOptions): ApiPromise&lt;GetGroupVersionResponse, Versions.GetGroupVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a group version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.getGroupVersion({
    groupId: "some example string",
    groupVersionId: "some example string",
  });
  // TODO: Handle 'response' of type GetGroupVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.GetGroupVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .getGroupVersion({ groupId: "some example string", groupVersionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetGroupVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupId</code> | <code>string</code> | The ID of the Greengrass group. |
| <code>groupVersionId</code> | <code>string</code> | The ID of the group version. This value maps to the ''Version'' property of the corresponding ''VersionInformation'' object, which is returned by ''ListGroupVersions'' requests. If the version is the last one that was associated with a group, the value also maps to the ''LatestVersion'' property of the corresponding ''GroupInformation'' object. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.getGroupVersion(request)`

- **OnSuccess**: <code>[GetGroupVersionResponse](src/models/get-group-version-response.ts)</code>
- **OnError**: throws <code>[Versions.GetGroupVersionError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.getGroupVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetGroupVersionResponse, Versions.GetGroupVersionError&gt;</code>, with `result.value` of type <code>[GetGroupVersionResponse](src/models/get-group-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLoggerDefinitionVersion(request: Versions.GetLoggerDefinitionVersionRequest, options?: RequestOptions): ApiPromise&lt;GetLoggerDefinitionVersionResponse, Versions.GetLoggerDefinitionVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a logger definition version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.getLoggerDefinitionVersion({
    loggerDefinitionId: "some example string",
    loggerDefinitionVersionId: "some example string",
  });
  // TODO: Handle 'response' of type GetLoggerDefinitionVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.GetLoggerDefinitionVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .getLoggerDefinitionVersion({
    loggerDefinitionId: "some example string",
    loggerDefinitionVersionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetLoggerDefinitionVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>loggerDefinitionId</code> | <code>string</code> | The ID of the logger definition. |
| <code>loggerDefinitionVersionId</code> | <code>string</code> | The ID of the logger definition version. This value maps to the ''Version'' property of the corresponding ''VersionInformation'' object, which is returned by ''ListLoggerDefinitionVersions'' requests. If the version is the last one that was associated with a logger definition, the value also maps to the ''LatestVersion'' property of the corresponding ''DefinitionInformation'' object. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.getLoggerDefinitionVersion(request)`

- **OnSuccess**: <code>[GetLoggerDefinitionVersionResponse](src/models/get-logger-definition-version-response.ts)</code>
- **OnError**: throws <code>[Versions.GetLoggerDefinitionVersionError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.getLoggerDefinitionVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetLoggerDefinitionVersionResponse, Versions.GetLoggerDefinitionVersionError&gt;</code>, with `result.value` of type <code>[GetLoggerDefinitionVersionResponse](src/models/get-logger-definition-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResourceDefinitionVersion(request: Versions.GetResourceDefinitionVersionRequest, options?: RequestOptions): ApiPromise&lt;GetResourceDefinitionVersionResponse, Versions.GetResourceDefinitionVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a resource definition version, including which resources are included in the version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.getResourceDefinitionVersion({
    resourceDefinitionId: "some example string",
    resourceDefinitionVersionId: "some example string",
  });
  // TODO: Handle 'response' of type GetResourceDefinitionVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.GetResourceDefinitionVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .getResourceDefinitionVersion({
    resourceDefinitionId: "some example string",
    resourceDefinitionVersionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetResourceDefinitionVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceDefinitionId</code> | <code>string</code> | The ID of the resource definition. |
| <code>resourceDefinitionVersionId</code> | <code>string</code> | The ID of the resource definition version. This value maps to the ''Version'' property of the corresponding ''VersionInformation'' object, which is returned by ''ListResourceDefinitionVersions'' requests. If the version is the last one that was associated with a resource definition, the value also maps to the ''LatestVersion'' property of the corresponding ''DefinitionInformation'' object. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.getResourceDefinitionVersion(request)`

- **OnSuccess**: <code>[GetResourceDefinitionVersionResponse](src/models/get-resource-definition-version-response.ts)</code>
- **OnError**: throws <code>[Versions.GetResourceDefinitionVersionError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.getResourceDefinitionVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetResourceDefinitionVersionResponse, Versions.GetResourceDefinitionVersionError&gt;</code>, with `result.value` of type <code>[GetResourceDefinitionVersionResponse](src/models/get-resource-definition-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSubscriptionDefinitionVersion(request: Versions.GetSubscriptionDefinitionVersionRequest, options?: RequestOptions): ApiPromise&lt;GetSubscriptionDefinitionVersionResponse, Versions.GetSubscriptionDefinitionVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a subscription definition version.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.getSubscriptionDefinitionVersion({
    subscriptionDefinitionId: "some example string",
    subscriptionDefinitionVersionId: "some example string",
  });
  // TODO: Handle 'response' of type GetSubscriptionDefinitionVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.GetSubscriptionDefinitionVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .getSubscriptionDefinitionVersion({
    subscriptionDefinitionId: "some example string",
    subscriptionDefinitionVersionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSubscriptionDefinitionVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>subscriptionDefinitionId</code> | <code>string</code> | The ID of the subscription definition. |
| <code>subscriptionDefinitionVersionId</code> | <code>string</code> | The ID of the subscription definition version. This value maps to the ''Version'' property of the corresponding ''VersionInformation'' object, which is returned by ''ListSubscriptionDefinitionVersions'' requests. If the version is the last one that was associated with a subscription definition, the value also maps to the ''LatestVersion'' property of the corresponding ''DefinitionInformation'' object. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.getSubscriptionDefinitionVersion(request)`

- **OnSuccess**: <code>[GetSubscriptionDefinitionVersionResponse](src/models/get-subscription-definition-version-response.ts)</code>
- **OnError**: throws <code>[Versions.GetSubscriptionDefinitionVersionError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.getSubscriptionDefinitionVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSubscriptionDefinitionVersionResponse, Versions.GetSubscriptionDefinitionVersionError&gt;</code>, with `result.value` of type <code>[GetSubscriptionDefinitionVersionResponse](src/models/get-subscription-definition-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listComponentVersions2(request: Versions.ListComponentVersions2Request, options?: RequestOptions): ApiPromise&lt;ListComponentVersionsResponse, Versions.ListComponentVersions2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of all versions for a component. Greater versions are listed first.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.listComponentVersions2({ arn: "some example string" });
  // TODO: Handle 'response' of type ListComponentVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.ListComponentVersions2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions.listComponentVersions2({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListComponentVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The ARN of the component. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to be returned per paginated request. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.listComponentVersions2(request)`

- **OnSuccess**: <code>[ListComponentVersionsResponse](src/models/list-component-versions-response.ts)</code>
- **OnError**: throws <code>[Versions.ListComponentVersions2Error](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.listComponentVersions2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListComponentVersionsResponse, Versions.ListComponentVersions2Error&gt;</code>, with `result.value` of type <code>[ListComponentVersionsResponse](src/models/list-component-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listConnectorDefinitionVersions(request: Versions.ListConnectorDefinitionVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListConnectorDefinitionVersionsResponse, Versions.ListConnectorDefinitionVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the versions of a connector definition, which are containers for connectors. Connectors run on the Greengrass core and contain built-in integration with local infrastructure, device protocols, AWS, and other cloud services.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.listConnectorDefinitionVersions({
    connectorDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type ListConnectorDefinitionVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.ListConnectorDefinitionVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .listConnectorDefinitionVersions({ connectorDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListConnectorDefinitionVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>connectorDefinitionId</code> | <code>string</code> | The ID of the connector definition. |
| <code>maxResults?</code> | <code>string</code> | The maximum number of results to be returned per request. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.listConnectorDefinitionVersions(request)`

- **OnSuccess**: <code>[ListConnectorDefinitionVersionsResponse](src/models/list-connector-definition-versions-response.ts)</code>
- **OnError**: throws <code>[Versions.ListConnectorDefinitionVersionsError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.listConnectorDefinitionVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListConnectorDefinitionVersionsResponse, Versions.ListConnectorDefinitionVersionsError&gt;</code>, with `result.value` of type <code>[ListConnectorDefinitionVersionsResponse](src/models/list-connector-definition-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCoreDefinitionVersions(request: Versions.ListCoreDefinitionVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListCoreDefinitionVersionsResponse, Versions.ListCoreDefinitionVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the versions of a core definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.listCoreDefinitionVersions({
    coreDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type ListCoreDefinitionVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.ListCoreDefinitionVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .listCoreDefinitionVersions({ coreDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCoreDefinitionVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>coreDefinitionId</code> | <code>string</code> | The ID of the core definition. |
| <code>maxResults?</code> | <code>string</code> | The maximum number of results to be returned per request. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.listCoreDefinitionVersions(request)`

- **OnSuccess**: <code>[ListCoreDefinitionVersionsResponse](src/models/list-core-definition-versions-response.ts)</code>
- **OnError**: throws <code>[Versions.ListCoreDefinitionVersionsError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.listCoreDefinitionVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCoreDefinitionVersionsResponse, Versions.ListCoreDefinitionVersionsError&gt;</code>, with `result.value` of type <code>[ListCoreDefinitionVersionsResponse](src/models/list-core-definition-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDeviceDefinitionVersions(request: Versions.ListDeviceDefinitionVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListDeviceDefinitionVersionsResponse, Versions.ListDeviceDefinitionVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the versions of a device definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.listDeviceDefinitionVersions({
    deviceDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type ListDeviceDefinitionVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.ListDeviceDefinitionVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .listDeviceDefinitionVersions({ deviceDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDeviceDefinitionVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>deviceDefinitionId</code> | <code>string</code> | The ID of the device definition. |
| <code>maxResults?</code> | <code>string</code> | The maximum number of results to be returned per request. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.listDeviceDefinitionVersions(request)`

- **OnSuccess**: <code>[ListDeviceDefinitionVersionsResponse](src/models/list-device-definition-versions-response.ts)</code>
- **OnError**: throws <code>[Versions.ListDeviceDefinitionVersionsError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.listDeviceDefinitionVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDeviceDefinitionVersionsResponse, Versions.ListDeviceDefinitionVersionsError&gt;</code>, with `result.value` of type <code>[ListDeviceDefinitionVersionsResponse](src/models/list-device-definition-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFunctionDefinitionVersions(request: Versions.ListFunctionDefinitionVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListFunctionDefinitionVersionsResponse, Versions.ListFunctionDefinitionVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the versions of a Lambda function definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.listFunctionDefinitionVersions({
    functionDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type ListFunctionDefinitionVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.ListFunctionDefinitionVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .listFunctionDefinitionVersions({ functionDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFunctionDefinitionVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>functionDefinitionId</code> | <code>string</code> | The ID of the Lambda function definition. |
| <code>maxResults?</code> | <code>string</code> | The maximum number of results to be returned per request. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.listFunctionDefinitionVersions(request)`

- **OnSuccess**: <code>[ListFunctionDefinitionVersionsResponse](src/models/list-function-definition-versions-response.ts)</code>
- **OnError**: throws <code>[Versions.ListFunctionDefinitionVersionsError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.listFunctionDefinitionVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFunctionDefinitionVersionsResponse, Versions.ListFunctionDefinitionVersionsError&gt;</code>, with `result.value` of type <code>[ListFunctionDefinitionVersionsResponse](src/models/list-function-definition-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGroupVersions(request: Versions.ListGroupVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListGroupVersionsResponse, Versions.ListGroupVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the versions of a group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.listGroupVersions({ groupId: "some example string" });
  // TODO: Handle 'response' of type ListGroupVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.ListGroupVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions.listGroupVersions({ groupId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListGroupVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groupId</code> | <code>string</code> | The ID of the Greengrass group. |
| <code>maxResults?</code> | <code>string</code> | The maximum number of results to be returned per request. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.listGroupVersions(request)`

- **OnSuccess**: <code>[ListGroupVersionsResponse](src/models/list-group-versions-response.ts)</code>
- **OnError**: throws <code>[Versions.ListGroupVersionsError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.listGroupVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListGroupVersionsResponse, Versions.ListGroupVersionsError&gt;</code>, with `result.value` of type <code>[ListGroupVersionsResponse](src/models/list-group-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLoggerDefinitionVersions(request: Versions.ListLoggerDefinitionVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListLoggerDefinitionVersionsResponse, Versions.ListLoggerDefinitionVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the versions of a logger definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.listLoggerDefinitionVersions({
    loggerDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type ListLoggerDefinitionVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.ListLoggerDefinitionVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .listLoggerDefinitionVersions({ loggerDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListLoggerDefinitionVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>loggerDefinitionId</code> | <code>string</code> | The ID of the logger definition. |
| <code>maxResults?</code> | <code>string</code> | The maximum number of results to be returned per request. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.listLoggerDefinitionVersions(request)`

- **OnSuccess**: <code>[ListLoggerDefinitionVersionsResponse](src/models/list-logger-definition-versions-response.ts)</code>
- **OnError**: throws <code>[Versions.ListLoggerDefinitionVersionsError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.listLoggerDefinitionVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListLoggerDefinitionVersionsResponse, Versions.ListLoggerDefinitionVersionsError&gt;</code>, with `result.value` of type <code>[ListLoggerDefinitionVersionsResponse](src/models/list-logger-definition-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listResourceDefinitionVersions(request: Versions.ListResourceDefinitionVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListResourceDefinitionVersionsResponse, Versions.ListResourceDefinitionVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the versions of a resource definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.listResourceDefinitionVersions({
    resourceDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type ListResourceDefinitionVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.ListResourceDefinitionVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .listResourceDefinitionVersions({ resourceDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListResourceDefinitionVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceDefinitionId</code> | <code>string</code> | The ID of the resource definition. |
| <code>maxResults?</code> | <code>string</code> | The maximum number of results to be returned per request. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.listResourceDefinitionVersions(request)`

- **OnSuccess**: <code>[ListResourceDefinitionVersionsResponse](src/models/list-resource-definition-versions-response.ts)</code>
- **OnError**: throws <code>[Versions.ListResourceDefinitionVersionsError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.listResourceDefinitionVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListResourceDefinitionVersionsResponse, Versions.ListResourceDefinitionVersionsError&gt;</code>, with `result.value` of type <code>[ListResourceDefinitionVersionsResponse](src/models/list-resource-definition-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSubscriptionDefinitionVersions(request: Versions.ListSubscriptionDefinitionVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListSubscriptionDefinitionVersionsResponse, Versions.ListSubscriptionDefinitionVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the versions of a subscription definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.listSubscriptionDefinitionVersions({
    subscriptionDefinitionId: "some example string",
  });
  // TODO: Handle 'response' of type ListSubscriptionDefinitionVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.ListSubscriptionDefinitionVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .listSubscriptionDefinitionVersions({ subscriptionDefinitionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSubscriptionDefinitionVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>subscriptionDefinitionId</code> | <code>string</code> | The ID of the subscription definition. |
| <code>maxResults?</code> | <code>string</code> | The maximum number of results to be returned per request. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or ''null'' if there are no additional results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.listSubscriptionDefinitionVersions(request)`

- **OnSuccess**: <code>[ListSubscriptionDefinitionVersionsResponse](src/models/list-subscription-definition-versions-response.ts)</code>
- **OnError**: throws <code>[Versions.ListSubscriptionDefinitionVersionsError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.listSubscriptionDefinitionVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSubscriptionDefinitionVersionsResponse, Versions.ListSubscriptionDefinitionVersionsError&gt;</code>, with `result.value` of type <code>[ListSubscriptionDefinitionVersionsResponse](src/models/list-subscription-definition-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotGreengrassError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

