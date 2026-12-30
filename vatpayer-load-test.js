// Generated flow adapted from Grafana k6 Studio (2.1.3) recording on 2026-12-30T14:27:10.216Z
// Required:
//   SESSION_TOKEN='...' k6 run vatpayer-load-test.js

import { group, sleep, check } from "k6";
import http from "k6/http";
import { Counter, Trend } from "k6/metrics";

const BASE_URL = __ENV.BASE_URL || "https://taxpayer-next-pre-dh2.gta.gov.qa";
const SESSION_COOKIE_NAME = __ENV.SESSION_COOKIE_NAME || "session";
const SESSION_TOKEN = __ENV.SESSION_TOKEN;
const TIN = __ENV.TIN || "5100000108";
const THINK_TIME_MIN_SECONDS = Number(__ENV.THINK_TIME_MIN_SECONDS || 0.5);
const THINK_TIME_MAX_SECONDS = Number(__ENV.THINK_TIME_MAX_SECONDS || 2);

const AUTH_DOC_FILE_NAME = "pillar2-authdoc.docx";
const AUTH_DOC_CONTENT_TYPE =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const AUTH_DOC = open(`./${AUTH_DOC_FILE_NAME}`, "b");

if (!SESSION_TOKEN) {
  throw new Error(
    "SESSION_TOKEN is required. Run with: SESSION_TOKEN='...' k6 run vatpayer-load-test.js",
  );
}

export const options = {
  stages: [
    { target: 10, duration: "15m" },
    { target: 10, duration: "15m" },
    { target: 0, duration: "10m" },
  ],
  summaryTrendStats: ["avg", "min", "med", "max", "p(90)", "p(95)"],
};

const endpointTimings = {
  pageHome: new Trend("endpoint_page_home", true),
  rscLocaleRoot: new Trend("endpoint_rsc_locale_root", true),
  rscNews: new Trend("endpoint_rsc_news", true),
  apiDocument: new Trend("endpoint_api_document", true),
  graphqlGetUserProfile: new Trend("endpoint_graphql_get_user_profile", true),
  graphqlGetTaxpayerTins: new Trend("endpoint_graphql_get_taxpayer_tins", true),
  graphqlGetTaxpayerTinDetail: new Trend(
    "endpoint_graphql_get_taxpayer_tin_detail",
    true,
  ),
  graphqlWebGetTotalTaxObligations: new Trend(
    "endpoint_graphql_web_get_total_tax_obligations",
    true,
  ),
  graphqlGetTaxpayerTasks: new Trend(
    "endpoint_graphql_get_taxpayer_tasks",
    true,
  ),
  graphqlGetApplicationsByTin: new Trend(
    "endpoint_graphql_get_applications_by_tin",
    true,
  ),
  graphqlWebGetCmsPage: new Trend("endpoint_graphql_web_get_cms_page", true),
  graphqlWebCheckVatRegistrationDuplicate: new Trend(
    "endpoint_graphql_web_check_vat_registration_duplicate",
    true,
  ),
  graphqlWebSaveVatRegistration: new Trend(
    "endpoint_graphql_web_save_vat_registration",
    true,
  ),
  graphqlWebGetVatRegistration: new Trend(
    "endpoint_graphql_web_get_vat_registration",
    true,
  ),
  graphqlGetUserDeclarationProfile: new Trend(
    "endpoint_graphql_get_user_declaration_profile",
    true,
  ),
  graphqlUnknown: new Trend("endpoint_graphql_unknown", true),
};

const endpointFailures = {
  pageHome: new Counter("endpoint_page_home_failures"),
  rscLocaleRoot: new Counter("endpoint_rsc_locale_root_failures"),
  rscNews: new Counter("endpoint_rsc_news_failures"),
  apiDocument: new Counter("endpoint_api_document_failures"),
  graphqlGetUserProfile: new Counter(
    "endpoint_graphql_get_user_profile_failures",
  ),
  graphqlGetTaxpayerTins: new Counter(
    "endpoint_graphql_get_taxpayer_tins_failures",
  ),
  graphqlGetTaxpayerTinDetail: new Counter(
    "endpoint_graphql_get_taxpayer_tin_detail_failures",
  ),
  graphqlWebGetTotalTaxObligations: new Counter(
    "endpoint_graphql_web_get_total_tax_obligations_failures",
  ),
  graphqlGetTaxpayerTasks: new Counter(
    "endpoint_graphql_get_taxpayer_tasks_failures",
  ),
  graphqlGetApplicationsByTin: new Counter(
    "endpoint_graphql_get_applications_by_tin_failures",
  ),
  graphqlWebGetCmsPage: new Counter(
    "endpoint_graphql_web_get_cms_page_failures",
  ),
  graphqlWebCheckVatRegistrationDuplicate: new Counter(
    "endpoint_graphql_web_check_vat_registration_duplicate_failures",
  ),
  graphqlWebSaveVatRegistration: new Counter(
    "endpoint_graphql_web_save_vat_registration_failures",
  ),
  graphqlWebGetVatRegistration: new Counter(
    "endpoint_graphql_web_get_vat_registration_failures",
  ),
  graphqlGetUserDeclarationProfile: new Counter(
    "endpoint_graphql_get_user_declaration_profile_failures",
  ),
  graphqlUnknown: new Counter("endpoint_graphql_unknown_failures"),
};

const graphqlEndpointMetrics = {
  GetUserProfile: {
    timing: endpointTimings.graphqlGetUserProfile,
    failures: endpointFailures.graphqlGetUserProfile,
  },
  GetTaxpayerTins: {
    timing: endpointTimings.graphqlGetTaxpayerTins,
    failures: endpointFailures.graphqlGetTaxpayerTins,
  },
  GetTaxpayerTinDetail: {
    timing: endpointTimings.graphqlGetTaxpayerTinDetail,
    failures: endpointFailures.graphqlGetTaxpayerTinDetail,
  },
  WebGetTotalTaxObligations: {
    timing: endpointTimings.graphqlWebGetTotalTaxObligations,
    failures: endpointFailures.graphqlWebGetTotalTaxObligations,
  },
  GetTaxpayerTasks: {
    timing: endpointTimings.graphqlGetTaxpayerTasks,
    failures: endpointFailures.graphqlGetTaxpayerTasks,
  },
  GetApplicationsByTin: {
    timing: endpointTimings.graphqlGetApplicationsByTin,
    failures: endpointFailures.graphqlGetApplicationsByTin,
  },
  WebGetCmsPage: {
    timing: endpointTimings.graphqlWebGetCmsPage,
    failures: endpointFailures.graphqlWebGetCmsPage,
  },
  WebCheckVatRegistrationDuplicate: {
    timing: endpointTimings.graphqlWebCheckVatRegistrationDuplicate,
    failures: endpointFailures.graphqlWebCheckVatRegistrationDuplicate,
  },
  WebSaveVatRegistration: {
    timing: endpointTimings.graphqlWebSaveVatRegistration,
    failures: endpointFailures.graphqlWebSaveVatRegistration,
  },
  WebGetVatRegistration: {
    timing: endpointTimings.graphqlWebGetVatRegistration,
    failures: endpointFailures.graphqlWebGetVatRegistration,
  },
  GetUserDeclarationProfile: {
    timing: endpointTimings.graphqlGetUserDeclarationProfile,
    failures: endpointFailures.graphqlGetUserDeclarationProfile,
  },
};

function getGraphqlMetric(body) {
  try {
    const operationName = JSON.parse(body).operationName;
    return (
      graphqlEndpointMetrics[operationName] || {
        timing: endpointTimings.graphqlUnknown,
        failures: endpointFailures.graphqlUnknown,
      }
    );
  } catch (error) {
    return {
      timing: endpointTimings.graphqlUnknown,
      failures: endpointFailures.graphqlUnknown,
    };
  }
}

function getPageMetric(url) {
  const path = String(url).replace(BASE_URL, "").split("?")[0];

  if (path === "/") {
    return {
      timing: endpointTimings.pageHome,
      failures: endpointFailures.pageHome,
    };
  }

  if (path === "/en") {
    return {
      timing: endpointTimings.rscLocaleRoot,
      failures: endpointFailures.rscLocaleRoot,
    };
  }

  if (path === "/en/news") {
    return {
      timing: endpointTimings.rscNews,
      failures: endpointFailures.rscNews,
    };
  }

  if (path === "/api/document") {
    return {
      timing: endpointTimings.apiDocument,
      failures: endpointFailures.apiDocument,
    };
  }

  return null;
}

function timedRequest(method, url, body, params) {
  const resp = http.request(method, url, body, params);
  // Matched on the requested URL, not resp.url: "/", "/en" and "/en/news"
  // redirect, so resp.url would be the redirect target.
  const requestUrl = String(url);
  const endpointMetric =
    method === "POST" && requestUrl.includes("/api/graphql")
      ? getGraphqlMetric(body)
      : getPageMetric(requestUrl);

  if (endpointMetric) {
    endpointMetric.timing.add(resp.timings.duration);

    if (resp.status >= 400) {
      endpointMetric.failures.add(1);
    }
  }

  return resp;
}

function checkStatus(resp, expected) {
  const label = resp.url || "request";

  console.log(`${label} -> status ${resp.status}`);

  if (resp.status !== 200) {
    console.log(`${label} -> response body:`);
    console.log(resp.body || "<empty response body>");
  }

  check(resp, {
    [`status equals ${expected}`]: (r) => r.status === expected,
  });
}

function thinkTime() {
  const min = Math.max(0, THINK_TIME_MIN_SECONDS);
  const max = Math.max(min, THINK_TIME_MAX_SECONDS);
  sleep(Math.random() * (max - min) + min);
}

function graphqlData(resp) {
  try {
    return resp.json().data || null;
  } catch (error) {
    return null;
  }
}

function toIsoDateTime(value) {
  const date = new Date(value || NaN);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function toDateOnly(value) {
  return value ? String(value).slice(0, 10) : null;
}

// Builds the "account" part of the save payload from getTaxpayerTinDetail.
function accountInput(tinDetail) {
  const account = (tinDetail && tinDetail.account) || {};
  const contacts = [].concat((tinDetail && tinDetail.contacts) || []);
  const contact = contacts.find((c) => c && c.email) || contacts[0] || {};
  const subtype = account.mociBusinessSubtype;

  return {
    crNumber: account.primaryIdNumber || null,
    legalNameEn: account.legalNameEn || null,
    legalNameAr: account.legalNameAr || null,
    tradeNameEn: account.tradeNameEn || null,
    tradeNameAr: account.tradeNameAr || null,
    establishmentDate: toIsoDateTime(account.establishmentDate),
    mociBusinessSubtype: subtype ? subtype.value : null,
    primaryEmail: contact.email || null,
    primaryMobile: contact.mobile || null,
  };
}

// The later saves also carry the regime and licence dates.
function fullAccountInput(tinDetail) {
  const account = (tinDetail && tinDetail.account) || {};

  return {
    ...accountInput(tinDetail),
    taxRegime: account.taxRegime ? account.taxRegime.value : null,
    licenseIssueDate: toDateOnly(account.licenseIssueDate),
    licenseExpiryDate: toDateOnly(account.licenseExpiryDate),
  };
}

function vatRegistrationInput(applicationId, account, overrides) {
  return {
    applicationId,
    tin: TIN,
    applicationType: "VAT_REGISTRATION",
    account,
    annualTaxSupplies: null,
    expectedTaxSupplies: null,
    annualTaxExpenses: null,
    willExceedMandatoryThreshold: null,
    thresholdExceededDate: null,
    turnoverTaxableSuppliesEvidence: null,
    vatActivityType: null,
    customVatActivityType: null,
    natureOfSupplies: null,
    vatAccountingBasis: null,
    isImporter: null,
    customsImporterCode: null,
    customsImporterEvidence: null,
    representativeRequired: false,
    representative: null,
    supportingDocuments: [],
    bankAccount: null,
    bankAccountId: null,
    effectiveDate: null,
    firstTaxableSupplyDate: null,
    isExemptSupplies: null,
    thresholdEvaluationResult: null,
    type: null,
    vatRegBasis: null,
    vatApplicantType: "NON_RESIDENT_ENTITY",
    vatLiabilityDate: null,
    vatReturnPeriod: null,
    comment: null,
    ...overrides,
  };
}

function findDraftApplicationId(duplicateCheck) {
  const duplicate = duplicateCheck && duplicateCheck.duplicateRegistration;
  const items = (duplicate && duplicate.items) || [];
  const draft = items.find((item) => /draft/i.test(String(item.status || "")));

  return draft ? draft.applicationId : null;
}

// Finds the object holding documentId wherever it sits in the upload response.
function findUploadedDocument(value) {
  if (!value || typeof value !== "object") {
    return null;
  }

  if (value.documentId) {
    return value;
  }

  for (const key of Object.keys(value)) {
    const found = findUploadedDocument(value[key]);

    if (found) {
      return found;
    }
  }

  return null;
}

function uploadedDocument(resp) {
  try {
    return findUploadedDocument(resp.json());
  } catch (error) {
    return null;
  }
}

export default function () {
  let params;
  let resp;
  let url;
  let data;
  const correlation_vars = {};

  http.cookieJar().set(BASE_URL, SESSION_COOKIE_NAME, SESSION_TOKEN);

  group("Default group", function () {
    params = {
      headers: {
        Accept: `text/html,application/xhtml+xml,application/xml;q=0.9,image/jxl,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7`,
      },
    };

    url = `${BASE_URL}/`;
    resp = timedRequest("GET", url, null, params);

    checkStatus(resp, 200);
    thinkTime();

    params = {
      headers: {
        rsc: `1`,
        "next-router-segment-prefetch": `/_tree`,
        "next-router-prefetch": `1`,
        "next-url": `/en/home`,
        Accept: `*/*`,
        Referer: `${BASE_URL}/en/home`,
      },
    };

    url = `${BASE_URL}/en?_rsc=eTTbFzJhAlGNZYy6`;
    resp = timedRequest("GET", url, null, params);

    params = {
      headers: {
        rsc: `1`,
        "next-router-segment-prefetch": `/_tree`,
        "next-router-prefetch": `1`,
        "next-url": `/en/home`,
        Accept: `*/*`,
        Referer: `${BASE_URL}/en/home`,
      },
    };

    url = `${BASE_URL}/en/news?_rsc=eTTbFzJhAlGNZYy6`;
    resp = timedRequest("GET", url, null, params);

    params = {
      headers: {
        accept: `application/graphql-response+json, application/json`,
        "content-type": `application/json`,
        "x-locale": `en`,
        Origin: BASE_URL,
        Referer: `${BASE_URL}/en/login-as`,
      },
    };

    url = `${BASE_URL}/api/graphql`;
    resp = timedRequest(
      "POST",
      url,
      `{"query":"\\n    query GetUserProfile {\\n  getUserProfile {\\n    email\\n    phoneNumber\\n    name\\n    qid\\n    role\\n    userId\\n  }\\n}\\n    ","operationName":"GetUserProfile"}`,
      params,
    );

    checkStatus(resp, 200);
    thinkTime();

    params = {
      headers: {
        accept: `application/graphql-response+json, application/json`,
        "content-type": `application/json`,
        "x-locale": `en`,
        Origin: BASE_URL,
        Referer: `${BASE_URL}/en/login-as`,
      },
    };

    url = `${BASE_URL}/api/graphql`;
    resp = timedRequest(
      "POST",
      url,
      `{"query":"\\n    query GetTaxpayerTins {\\n  getTaxpayerTins {\\n    ...TinDetailsBaseFields\\n    taxes {\\n      taxType\\n      uin\\n      pillarTwoGroupTin\\n    }\\n    hasTin\\n    isSelfTin\\n    isOwnCompanyTin\\n    isAgentClientTin\\n    applicationNumber\\n    applicationStatusName\\n    recordSource\\n    recordStatus\\n    applicationType {\\n      label\\n      value\\n    }\\n    identifierType\\n    primaryNumber\\n    primaryNumberType\\n    residentType\\n    tinSource\\n    roleType\\n    sourceSystem {\\n      label\\n      value\\n    }\\n    taxAgent {\\n      agentType\\n      accountRole\\n      registrationNumber\\n      status {\\n        label\\n        value\\n      }\\n      effectiveFrom\\n      effectiveTo\\n      conditionalRenewal\\n      isActive\\n      isEligible\\n    }\\n    rep {\\n      accountRole\\n      registrationNumber\\n      status {\\n        label\\n        value\\n      }\\n      effectiveFrom\\n      effectiveTo\\n      conditionalRenewal\\n      isActive\\n      isEligible\\n    }\\n    taxRegime\\n  }\\n}\\n    fragment TinDetailsBaseFields on TinDetails {\\n  accountId\\n  tin\\n  bpStatus\\n  legalNameEn\\n  legalNameAr\\n  accountRoles\\n  taxIdentifierNumber\\n  taxIdentifierType\\n}","operationName":"GetTaxpayerTins"}`,
      params,
    );

    checkStatus(resp, 200);
    thinkTime();

    params = {
      headers: {
        "x-selected-tin": TIN,
        accept: `application/graphql-response+json, application/json`,
        "content-type": `application/json`,
        "x-locale": `en`,
        Origin: BASE_URL,
        Referer: `${BASE_URL}/en/${TIN}/dashboard`,
      },
    };

    url = `${BASE_URL}/api/graphql`;
    resp = timedRequest(
      "POST",
      url,
      `{"query":"\\n    query GetUserProfile {\\n  getUserProfile {\\n    email\\n    phoneNumber\\n    name\\n    qid\\n    role\\n    userId\\n  }\\n}\\n    ","operationName":"GetUserProfile"}`,
      params,
    );

    checkStatus(resp, 200);
    thinkTime();

    params = {
      headers: {
        "x-selected-tin": TIN,
        accept: `application/graphql-response+json, application/json`,
        "content-type": `application/json`,
        "x-locale": `en`,
        Origin: BASE_URL,
        Referer: `${BASE_URL}/en/${TIN}/dashboard`,
      },
    };

    url = `${BASE_URL}/api/graphql`;
    resp = timedRequest(
      "POST",
      url,
      `{"query":"\\n    query GetTaxpayerTinDetail($tin: String!) {\\n  getTaxpayerTinDetail(tin: $tin) {\\n    ...TaxpayerLookupProfileFields\\n  }\\n}\\n    fragment TaxpayerAccountDataverseFields on TaxpayerAccountSummary {\\n  externalEntityId\\n  establishmentCardNumber\\n  sectorAsPerEstablishmentCard\\n  legalFormEstablishment {\\n    label\\n    value\\n  }\\n  totalNumberofEmployees\\n  totalNumberofQatariEmployees\\n  citAccountingPeriod {\\n    label\\n    value\\n  }\\n  citAccountingPeriodFrom\\n  citAccountingPeriodTo\\n  moiEstablishmentId\\n  licenseFirstFlag\\n  commercialRegistrationEquivalentNumber\\n  foreignTin\\n  licensingAuthority {\\n    label\\n    value\\n  }\\n}\\nfragment TaxpayerLookupProfileFields on TaxpayerLookupProfile {\\n  tin\\n  taxIdentifier {\\n    taxIdentifierId\\n    taxIdentifierType\\n    taxIdentifierNumber\\n    isActive\\n    state {\\n      label\\n      value\\n    }\\n    isActive\\n  }\\n  taxProfiles {\\n    taxProfileId\\n    taxPillarTwoId\\n    vatGroupId\\n    taxType\\n    state {\\n      label\\n      value\\n    }\\n    effectiveFrom\\n    effectiveTo\\n    uin\\n    taxCertificateReceivedDate\\n    citDetails {\\n      taxId\\n      taxProfileId\\n      accountingPeriod {\\n        label\\n        value\\n      }\\n      accountingPeriodFrom\\n      accountingPeriodTo\\n      specialApRequested\\n      reasonAccountingPeriod {\\n        label\\n        value\\n      }\\n      reasonExplanation\\n      estimatedFirstIncomeActivityDate\\n      specialRegimeScreeningFlag\\n      totalEmployees\\n      qatariEmployees\\n      expectedRevenues12Months\\n      projectedDurationOfActivity\\n      establishmentItRegime\\n      taxRate\\n      businessActivity\\n      exemptionDetails\\n      permitDetails\\n      agreementDateFrom\\n      state {\\n        label\\n        value\\n      }\\n    }\\n    vatDetails {\\n      taxId\\n      taxProfileId\\n      vatRegBasis\\n      applicantType\\n      vatGroupIntention\\n      annualTaxSupplies\\n      expectedTaxSupplies\\n      annualTaxExpenses\\n      thresholdEvaluationResult {\\n        label\\n        value\\n      }\\n      firstTaxableSupplyDate\\n      thresholdExceededDate\\n      vatLiabilityDate\\n      effectiveDate\\n      vatActivityType\\n      customVatActivityType\\n      natureOfSupplies\\n      isExemptSupplies\\n      isImporter\\n      customsImporterCode\\n      vatAccountingBasis\\n      vatReturnPeriod\\n      readinessAssessment\\n      repAccountId\\n      repTin\\n      state {\\n        label\\n        value\\n      }\\n      willExceedMandatoryThreshold\\n    }\\n    exciseDetails {\\n      taxId\\n      taxProfileId\\n      natureOfExciseActivities {\\n        label\\n        value\\n      }\\n      etConfitionsMetDate\\n      etExciseCommencementDate\\n      goodsDetail {\\n        goodsId\\n        taxEtId\\n        exciseGoodsCategory {\\n          label\\n          value\\n        }\\n        hsCode\\n        previousImportActivityDetails\\n        projectedAnnualVolume\\n        productionCapacity\\n        warehouseIndicator\\n        addresses {\\n          addressId\\n          addressType {\\n            label\\n            value\\n          }\\n          country {\\n            label\\n            value\\n          }\\n          city {\\n            label\\n            value\\n          }\\n          zone\\n          street\\n          building\\n          floor\\n          unit\\n          poBox\\n          postalCode\\n        }\\n      }\\n      preExciseRegsCancellationDate\\n      preExciseRegsCancellationReason\\n      reviewFlag\\n      state {\\n        label\\n        value\\n      }\\n    }\\n    pTwoDetails {\\n      taxPillarTwoId\\n      taxProfileId\\n      pillarTwoGroupTin\\n      dleActingForPillarTwoGroup {\\n        label\\n        value\\n      }\\n      mneGroupName\\n      reportingFyStartDate\\n      reportingFyEndDate\\n      isDleUpe\\n      upeLocationJurisdiction {\\n        id\\n        name\\n        code\\n        nameEn\\n        nameAr\\n        iso3\\n      }\\n      upeNameEn\\n      upeIdentificationNumber\\n      isUpeFileGIR\\n      isSbsSafeHarbor\\n      hasDfe\\n      isDleDfe\\n      dfeLocationJurisdiction {\\n        id\\n        name\\n        code\\n        nameEn\\n        nameAr\\n        iso3\\n      }\\n      dfeLegalNameEn\\n      dfeIdentificationNumber\\n      lateRegistrationPenalty\\n      paymentReferenceNumber\\n      scopeStatus {\\n        label\\n        value\\n      }\\n      specialReportingFyStartDate\\n      specialReportingFyEndDate\\n      transitionalFyStartDate\\n      transitionalFyEndDate\\n      registrationStatus {\\n        label\\n        value\\n      }\\n      deregistrationEffectiveDate\\n      state {\\n        label\\n        value\\n      }\\n    }\\n  }\\n  account {\\n    accountId\\n    accountType {\\n      label\\n      value\\n    }\\n    taxRegime {\\n      label\\n      value\\n    }\\n    organizationSubtype {\\n      label\\n      value\\n    }\\n    taxRegime {\\n      label\\n      value\\n    }\\n    residentType\\n    vatApplicantType\\n    primaryIdType {\\n      label\\n      value\\n    }\\n    primaryIdNumber\\n    legalNameEn\\n    legalNameAr\\n    tradeNameEn\\n    tradeNameAr\\n    establishmentDate\\n    licenseIssueDate\\n    licenseExpiryDate\\n    mociBusinessSubtype {\\n      label\\n      value\\n    }\\n    publicEntityIdentifier\\n    racaReference\\n    naturalPersonActivityTrigger\\n    foreignRegistrationIdentity\\n    mandatoryVatRegistration\\n    registeredCapital\\n    numberOfBranches\\n    accountStatus {\\n      label\\n      value\\n    }\\n    accountRoles\\n    ...TaxpayerAccountDataverseFields\\n    state {\\n      label\\n      value\\n    }\\n  }\\n  shareholderOwnership {\\n    shareholderOwnershipId\\n    shareholderReferenceNumber\\n    sourceReferenceNumber\\n    qatariCompanyName\\n    qatariCompanyCr\\n    shareholderAccount {\\n      id\\n      name\\n    }\\n    shareholderType {\\n      label\\n      value\\n    }\\n    shareholderLegalName\\n    shareholderNameInArabic\\n    residencyStatus {\\n      label\\n      value\\n    }\\n    nationality {\\n      id\\n      name\\n      code\\n      nameEn\\n      nameAr\\n      iso3\\n    }\\n    countryOfResidence {\\n      id\\n      name\\n      code\\n      nameEn\\n      nameAr\\n      iso3\\n    }\\n    idType {\\n      label\\n      value\\n    }\\n    idNumber\\n    shareClass {\\n      label\\n      value\\n    }\\n    ownershipRole {\\n      label\\n      value\\n    }\\n    numberOfSharesHeld\\n    ownershipPercentage\\n    votingRightsPercentage\\n    profitSharingPercent\\n    effectiveOwnershipStartDate\\n    effectiveOwnershipEndDate\\n    status {\\n      label\\n      value\\n    }\\n    state {\\n      label\\n      value\\n    }\\n  }\\n  businessActivities {\\n    businessActivityId\\n    sectorNumber\\n    economicSectorNameEn\\n    economicSectorNameAr\\n    activityStartDate\\n    isicCode\\n    isicVersion\\n    activityDescriptionEn\\n    activityDescriptionAr\\n    activityStatus {\\n      label\\n      value\\n    }\\n    sourceMainActivityIndicator\\n    state {\\n      label\\n      value\\n    }\\n  }\\n  addresses {\\n    addressId\\n    addressType {\\n      label\\n      value\\n    }\\n    country {\\n      id\\n      name\\n      code\\n      nameEn\\n      nameAr\\n      iso3\\n    }\\n    city\\n    zone\\n    street\\n    building\\n    floor\\n    unit\\n    office\\n    poBox\\n    postalCode\\n    state {\\n      label\\n      value\\n    }\\n  }\\n  contacts {\\n    contactId\\n    firstNameEn\\n    lastNameEn\\n    firstNameAr\\n    lastNameAr\\n    idType {\\n      label\\n      value\\n    }\\n    idNumber\\n    issuingCountry {\\n      id\\n      name\\n      code\\n      nameEn\\n      nameAr\\n      iso3\\n    }\\n    nationality {\\n      id\\n      name\\n      code\\n      nameEn\\n      nameAr\\n      iso3\\n    }\\n    position\\n    expiryDate\\n    issueDate\\n    mobile\\n    phone\\n    email\\n    fullName\\n    sourceTransactionId\\n    employeeFullNameAr\\n    dateOfBirth\\n    residencyEligibilityStatus {\\n      label\\n      value\\n    }\\n    employmentStatus {\\n      label\\n      value\\n    }\\n    molWpsRegistrationReference\\n    designation\\n    zone\\n    street\\n    building\\n    floor\\n    unit\\n    poBox\\n    postalCode\\n    city\\n    country {\\n      id\\n      name\\n      code\\n      nameEn\\n      nameAr\\n      iso3\\n    }\\n    activeType {\\n      label\\n      value\\n    }\\n    nasId\\n    systemId\\n    contactPersonType {\\n      label\\n      value\\n    }\\n    roleType\\n    state {\\n      label\\n      value\\n    }\\n  }\\n  branches {\\n    branchId\\n    branchReferenceNumber\\n    legalNameEn\\n    legalNameAr\\n    primaryEmail\\n    primaryMobile\\n  }\\n  contactChannels {\\n    contactChannelId\\n    contactChannelType {\\n      label\\n      value\\n    }\\n    value\\n    recommended\\n    state {\\n      label\\n      value\\n    }\\n  }\\n  certificates {\\n    certificateId\\n    issueDate\\n    certificateType {\\n      label\\n      value\\n    }\\n    subject\\n    taxType {\\n      label\\n      value\\n    }\\n    classification {\\n      label\\n      value\\n    }\\n    certificateValidity\\n    state {\\n      label\\n      value\\n    }\\n    supportingDocuments {\\n      supportingDocumentId\\n      function\\n      transactionType\\n      documentType\\n      documentId\\n      documentVersion\\n      documentName\\n      documentSize\\n      entityName\\n      entityGuid\\n      account {\\n        id\\n        name\\n      }\\n      contact {\\n        id\\n        name\\n      }\\n    }\\n  }\\n}","variables":{"tin":"${TIN}"},"operationName":"GetTaxpayerTinDetail"}`,
      params,
    );

    checkStatus(resp, 200);
    thinkTime();

    params = {
      headers: {
        "x-selected-tin": TIN,
        accept: `application/graphql-response+json, application/json`,
        "content-type": `application/json`,
        "x-locale": `en`,
        Origin: BASE_URL,
        Referer: `${BASE_URL}/en/${TIN}/dashboard`,
      },
    };

    url = `${BASE_URL}/api/graphql`;
    resp = timedRequest(
      "POST",
      url,
      `{"query":"\\n    query WebGetTotalTaxObligations {\\n  getPayableLiabilities {\\n    liabilityNumber\\n    hasActivePRN\\n    details {\\n      taxType\\n      taxPeriod\\n      dueDate\\n      originalAmount\\n      outstandingAmount\\n      amountToPay\\n      currency\\n      status\\n      prn\\n    }\\n    principal {\\n      ...LiabilityLineFields\\n    }\\n    penalty {\\n      ...LiabilityLineFields\\n    }\\n    fine {\\n      ...LiabilityLineFields\\n    }\\n  }\\n}\\n    fragment LiabilityLineFields on PayBtDuePaymentRow {\\n  liabilityDescription\\n  taxCategory\\n  dueDate\\n  originalAmount\\n  outstandingAmount\\n  amountToPay\\n}","operationName":"WebGetTotalTaxObligations"}`,
      params,
    );

    checkStatus(resp, 200);
    thinkTime();

    params = {
      headers: {
        "x-selected-tin": TIN,
        accept: `application/graphql-response+json, application/json`,
        "content-type": `application/json`,
        "x-locale": `en`,
        Origin: BASE_URL,
        Referer: `${BASE_URL}/en/${TIN}/dashboard`,
      },
    };

    url = `${BASE_URL}/api/graphql`;
    resp = timedRequest(
      "POST",
      url,
      `{"query":"\\n    query GetTaxpayerTasks($tin: String) {\\n  getTaxpayerTasks(tin: $tin) {\\n    applicationId\\n    priority\\n    status\\n    statusDisplay\\n    submissionTime\\n    createdDate\\n    taskNo\\n    subject\\n    tin\\n    taxpayer {\\n      avatarUrl\\n      email\\n      name\\n      userId\\n    }\\n    type\\n    taxType\\n    taxpayerRegistrationApplicationType\\n    invitationType\\n    delegationRequestType\\n    taxAgentRepRoleType\\n  }\\n}\\n    ","variables":{"tin":"${TIN}"},"operationName":"GetTaxpayerTasks"}`,
      params,
    );

    checkStatus(resp, 200);
    thinkTime();

    params = {
      headers: {
        "x-selected-tin": TIN,
        accept: `application/graphql-response+json, application/json`,
        "content-type": `application/json`,
        "x-locale": `en`,
        Origin: BASE_URL,
        Referer: `${BASE_URL}/en/${TIN}/dashboard`,
      },
    };

    url = `${BASE_URL}/api/graphql`;
    resp = timedRequest(
      "POST",
      url,
      `{"query":"\\n    query GetApplicationsByTin($tin: String, $identifierType: TaxIdentifierType, $applicationType: ApplicationQueryType, $taxType: TaxType, $applicationStatus: ApplicationStatus, $businessApplicationType: ApplicationType, $submittedFrom: Date, $submittedTo: Date, $page: Int, $pageSize: Int) {\\n  getApplicationsByTin(\\n    tin: $tin\\n    identifierType: $identifierType\\n    applicationType: $applicationType\\n    taxType: $taxType\\n    applicationStatus: $applicationStatus\\n    businessApplicationType: $businessApplicationType\\n    submittedFrom: $submittedFrom\\n    submittedTo: $submittedTo\\n    page: $page\\n    pageSize: $pageSize\\n  ) {\\n    accountId\\n    accountIdName\\n    applicationId\\n    applicationNumber\\n    applicationType\\n    applicationStatus\\n    applicationStatusName\\n    approver\\n    approverName\\n    authoritySource {\\n      label\\n      value\\n    }\\n    isAutoGenerated\\n    submissionDate\\n    submissionContact\\n    sourceCreatedBy\\n    sourceCreationTime\\n    taxpayerAccessMode {\\n      label\\n      value\\n    }\\n    taxpayerEditable\\n    taxpayerReadonly\\n    taxpayerRegistrationApplicationType\\n    invitationType\\n    taxType\\n    taxTypeName\\n    flowCode\\n    priority\\n    subject\\n  }\\n}\\n    ","variables":{"tin":"${TIN}","applicationType":"QueryTaxpayer","identifierType":"TIN"},"operationName":"GetApplicationsByTin"}`,
      params,
    );

    checkStatus(resp, 200);
    thinkTime();

    params = {
      headers: {
        "x-selected-tin": TIN,
        accept: `application/graphql-response+json, application/json`,
        "content-type": `application/json`,
        "x-locale": `en`,
        Origin: BASE_URL,
        Referer: `${BASE_URL}/en/${TIN}/dashboard`,
      },
    };

    url = `${BASE_URL}/api/graphql`;
    resp = timedRequest(
      "POST",
      url,
      `{"query":"\\n    query GetTaxpayerTins {\\n  getTaxpayerTins {\\n    ...TinDetailsBaseFields\\n    taxes {\\n      taxType\\n      uin\\n      pillarTwoGroupTin\\n    }\\n    hasTin\\n    isSelfTin\\n    isOwnCompanyTin\\n    isAgentClientTin\\n    applicationNumber\\n    applicationStatusName\\n    recordSource\\n    recordStatus\\n    applicationType {\\n      label\\n      value\\n    }\\n    identifierType\\n    primaryNumber\\n    primaryNumberType\\n    residentType\\n    tinSource\\n    roleType\\n    sourceSystem {\\n      label\\n      value\\n    }\\n    taxAgent {\\n      agentType\\n      accountRole\\n      registrationNumber\\n      status {\\n        label\\n        value\\n      }\\n      effectiveFrom\\n      effectiveTo\\n      conditionalRenewal\\n      isActive\\n      isEligible\\n    }\\n    rep {\\n      accountRole\\n      registrationNumber\\n      status {\\n        label\\n        value\\n      }\\n      effectiveFrom\\n      effectiveTo\\n      conditionalRenewal\\n      isActive\\n      isEligible\\n    }\\n    taxRegime\\n  }\\n}\\n    fragment TinDetailsBaseFields on TinDetails {\\n  accountId\\n  tin\\n  bpStatus\\n  legalNameEn\\n  legalNameAr\\n  accountRoles\\n  taxIdentifierNumber\\n  taxIdentifierType\\n}","operationName":"GetTaxpayerTins"}`,
      params,
    );

    checkStatus(resp, 200);
    thinkTime();

    params = {
      headers: {
        "x-selected-tin": TIN,
        accept: `application/graphql-response+json, application/json`,
        "content-type": `application/json`,
        "x-locale": `en`,
        Origin: BASE_URL,
        Referer: `${BASE_URL}/en/${TIN}/services/vat-registration/guide`,
      },
    };

    url = `${BASE_URL}/api/graphql`;
    resp = timedRequest(
      "POST",
      url,
      `{"query":"\\n    query WebGetCmsPage($pageKey: String!, $locale: CmsContentLocale) {\\n  getCmsPage(pageKey: $pageKey, locale: $locale) {\\n    pageKey\\n    items {\\n      locale\\n      title\\n      version\\n      blocks\\n    }\\n  }\\n}\\n    ","variables":{"locale":"EN","pageKey":"value_added_tax_registration"},"operationName":"WebGetCmsPage"}`,
      params,
    );

    checkStatus(resp, 200);
    thinkTime();

    params = {
      headers: {
        "x-selected-tin": TIN,
        accept: `application/graphql-response+json, application/json`,
        "content-type": `application/json`,
        "x-locale": `en`,
        Origin: BASE_URL,
        Referer: `${BASE_URL}/en/${TIN}/services/vat-registration/guide`,
      },
    };

    url = `${BASE_URL}/api/graphql`;
    resp = timedRequest(
      "POST",
      url,
      `{"query":"\\n    query WebCheckVatRegistrationDuplicate($tin: String!) {\\n  checkVatRegistrationDuplicate(tin: $tin) {\\n    access {\\n      allowed\\n      reasonCode\\n      allowedActions\\n    }\\n    duplicateRegistration {\\n      exists\\n      items {\\n        applicationId\\n        status\\n        regActionType\\n        applicant {\\n          email\\n          userId\\n          name\\n        }\\n      }\\n    }\\n  }\\n}\\n    ","variables":{"tin":"${TIN}"},"operationName":"WebCheckVatRegistrationDuplicate"}`,
      params,
    );

    checkStatus(resp, 200);
    data = graphqlData(resp);
    correlation_vars.draftApplicationId = findDraftApplicationId(
      data && data.checkVatRegistrationDuplicate,
    );
    thinkTime();

    params = {
      headers: {
        "x-selected-tin": TIN,
        accept: `application/graphql-response+json, application/json`,
        "content-type": `application/json`,
        "x-locale": `en`,
        Origin: BASE_URL,
        Referer: `${BASE_URL}/en/${TIN}/services/vat-registration/guide`,
      },
    };

    url = `${BASE_URL}/api/graphql`;
    resp = timedRequest(
      "POST",
      url,
      `{"query":"\\n    query GetTaxpayerTinDetail($tin: String!) {\\n  getTaxpayerTinDetail(tin: $tin) {\\n    ...TaxpayerLookupProfileFields\\n  }\\n}\\n    fragment TaxpayerAccountDataverseFields on TaxpayerAccountSummary {\\n  externalEntityId\\n  establishmentCardNumber\\n  sectorAsPerEstablishmentCard\\n  legalFormEstablishment {\\n    label\\n    value\\n  }\\n  totalNumberofEmployees\\n  totalNumberofQatariEmployees\\n  citAccountingPeriod {\\n    label\\n    value\\n  }\\n  citAccountingPeriodFrom\\n  citAccountingPeriodTo\\n  moiEstablishmentId\\n  licenseFirstFlag\\n  commercialRegistrationEquivalentNumber\\n  foreignTin\\n  licensingAuthority {\\n    label\\n    value\\n  }\\n}\\nfragment TaxpayerLookupProfileFields on TaxpayerLookupProfile {\\n  tin\\n  taxIdentifier {\\n    taxIdentifierId\\n    taxIdentifierType\\n    taxIdentifierNumber\\n    isActive\\n    state {\\n      label\\n      value\\n    }\\n    isActive\\n  }\\n  taxProfiles {\\n    taxProfileId\\n    taxPillarTwoId\\n    vatGroupId\\n    taxType\\n    state {\\n      label\\n      value\\n    }\\n    effectiveFrom\\n    effectiveTo\\n    uin\\n    taxCertificateReceivedDate\\n    citDetails {\\n      taxId\\n      taxProfileId\\n      accountingPeriod {\\n        label\\n        value\\n      }\\n      accountingPeriodFrom\\n      accountingPeriodTo\\n      specialApRequested\\n      reasonAccountingPeriod {\\n        label\\n        value\\n      }\\n      reasonExplanation\\n      estimatedFirstIncomeActivityDate\\n      specialRegimeScreeningFlag\\n      totalEmployees\\n      qatariEmployees\\n      expectedRevenues12Months\\n      projectedDurationOfActivity\\n      establishmentItRegime\\n      taxRate\\n      businessActivity\\n      exemptionDetails\\n      permitDetails\\n      agreementDateFrom\\n      state {\\n        label\\n        value\\n      }\\n    }\\n    vatDetails {\\n      taxId\\n      taxProfileId\\n      vatRegBasis\\n      applicantType\\n      vatGroupIntention\\n      annualTaxSupplies\\n      expectedTaxSupplies\\n      annualTaxExpenses\\n      thresholdEvaluationResult {\\n        label\\n        value\\n      }\\n      firstTaxableSupplyDate\\n      thresholdExceededDate\\n      vatLiabilityDate\\n      effectiveDate\\n      vatActivityType\\n      customVatActivityType\\n      natureOfSupplies\\n      isExemptSupplies\\n      isImporter\\n      customsImporterCode\\n      vatAccountingBasis\\n      vatReturnPeriod\\n      readinessAssessment\\n      repAccountId\\n      repTin\\n      state {\\n        label\\n        value\\n      }\\n      willExceedMandatoryThreshold\\n    }\\n    exciseDetails {\\n      taxId\\n      taxProfileId\\n      natureOfExciseActivities {\\n        label\\n        value\\n      }\\n      etConfitionsMetDate\\n      etExciseCommencementDate\\n      goodsDetail {\\n        goodsId\\n        taxEtId\\n        exciseGoodsCategory {\\n          label\\n          value\\n        }\\n        hsCode\\n        previousImportActivityDetails\\n        projectedAnnualVolume\\n        productionCapacity\\n        warehouseIndicator\\n        addresses {\\n          addressId\\n          addressType {\\n            label\\n            value\\n          }\\n          country {\\n            label\\n            value\\n          }\\n          city {\\n            label\\n            value\\n          }\\n          zone\\n          street\\n          building\\n          floor\\n          unit\\n          poBox\\n          postalCode\\n        }\\n      }\\n      preExciseRegsCancellationDate\\n      preExciseRegsCancellationReason\\n      reviewFlag\\n      state {\\n        label\\n        value\\n      }\\n    }\\n    pTwoDetails {\\n      taxPillarTwoId\\n      taxProfileId\\n      pillarTwoGroupTin\\n      dleActingForPillarTwoGroup {\\n        label\\n        value\\n      }\\n      mneGroupName\\n      reportingFyStartDate\\n      reportingFyEndDate\\n      isDleUpe\\n      upeLocationJurisdiction {\\n        id\\n        name\\n        code\\n        nameEn\\n        nameAr\\n        iso3\\n      }\\n      upeNameEn\\n      upeIdentificationNumber\\n      isUpeFileGIR\\n      isSbsSafeHarbor\\n      hasDfe\\n      isDleDfe\\n      dfeLocationJurisdiction {\\n        id\\n        name\\n        code\\n        nameEn\\n        nameAr\\n        iso3\\n      }\\n      dfeLegalNameEn\\n      dfeIdentificationNumber\\n      lateRegistrationPenalty\\n      paymentReferenceNumber\\n      scopeStatus {\\n        label\\n        value\\n      }\\n      specialReportingFyStartDate\\n      specialReportingFyEndDate\\n      transitionalFyStartDate\\n      transitionalFyEndDate\\n      registrationStatus {\\n        label\\n        value\\n      }\\n      deregistrationEffectiveDate\\n      state {\\n        label\\n        value\\n      }\\n    }\\n  }\\n  account {\\n    accountId\\n    accountType {\\n      label\\n      value\\n    }\\n    taxRegime {\\n      label\\n      value\\n    }\\n    organizationSubtype {\\n      label\\n      value\\n    }\\n    taxRegime {\\n      label\\n      value\\n    }\\n    residentType\\n    vatApplicantType\\n    primaryIdType {\\n      label\\n      value\\n    }\\n    primaryIdNumber\\n    legalNameEn\\n    legalNameAr\\n    tradeNameEn\\n    tradeNameAr\\n    establishmentDate\\n    licenseIssueDate\\n    licenseExpiryDate\\n    mociBusinessSubtype {\\n      label\\n      value\\n    }\\n    publicEntityIdentifier\\n    racaReference\\n    naturalPersonActivityTrigger\\n    foreignRegistrationIdentity\\n    mandatoryVatRegistration\\n    registeredCapital\\n    numberOfBranches\\n    accountStatus {\\n      label\\n      value\\n    }\\n    accountRoles\\n    ...TaxpayerAccountDataverseFields\\n    state {\\n      label\\n      value\\n    }\\n  }\\n  shareholderOwnership {\\n    shareholderOwnershipId\\n    shareholderReferenceNumber\\n    sourceReferenceNumber\\n    qatariCompanyName\\n    qatariCompanyCr\\n    shareholderAccount {\\n      id\\n      name\\n    }\\n    shareholderType {\\n      label\\n      value\\n    }\\n    shareholderLegalName\\n    shareholderNameInArabic\\n    residencyStatus {\\n      label\\n      value\\n    }\\n    nationality {\\n      id\\n      name\\n      code\\n      nameEn\\n      nameAr\\n      iso3\\n    }\\n    countryOfResidence {\\n      id\\n      name\\n      code\\n      nameEn\\n      nameAr\\n      iso3\\n    }\\n    idType {\\n      label\\n      value\\n    }\\n    idNumber\\n    shareClass {\\n      label\\n      value\\n    }\\n    ownershipRole {\\n      label\\n      value\\n    }\\n    numberOfSharesHeld\\n    ownershipPercentage\\n    votingRightsPercentage\\n    profitSharingPercent\\n    effectiveOwnershipStartDate\\n    effectiveOwnershipEndDate\\n    status {\\n      label\\n      value\\n    }\\n    state {\\n      label\\n      value\\n    }\\n  }\\n  businessActivities {\\n    businessActivityId\\n    sectorNumber\\n    economicSectorNameEn\\n    economicSectorNameAr\\n    activityStartDate\\n    isicCode\\n    isicVersion\\n    activityDescriptionEn\\n    activityDescriptionAr\\n    activityStatus {\\n      label\\n      value\\n    }\\n    sourceMainActivityIndicator\\n    state {\\n      label\\n      value\\n    }\\n  }\\n  addresses {\\n    addressId\\n    addressType {\\n      label\\n      value\\n    }\\n    country {\\n      id\\n      name\\n      code\\n      nameEn\\n      nameAr\\n      iso3\\n    }\\n    city\\n    zone\\n    street\\n    building\\n    floor\\n    unit\\n    office\\n    poBox\\n    postalCode\\n    state {\\n      label\\n      value\\n    }\\n  }\\n  contacts {\\n    contactId\\n    firstNameEn\\n    lastNameEn\\n    firstNameAr\\n    lastNameAr\\n    idType {\\n      label\\n      value\\n    }\\n    idNumber\\n    issuingCountry {\\n      id\\n      name\\n      code\\n      nameEn\\n      nameAr\\n      iso3\\n    }\\n    nationality {\\n      id\\n      name\\n      code\\n      nameEn\\n      nameAr\\n      iso3\\n    }\\n    position\\n    expiryDate\\n    issueDate\\n    mobile\\n    phone\\n    email\\n    fullName\\n    sourceTransactionId\\n    employeeFullNameAr\\n    dateOfBirth\\n    residencyEligibilityStatus {\\n      label\\n      value\\n    }\\n    employmentStatus {\\n      label\\n      value\\n    }\\n    molWpsRegistrationReference\\n    designation\\n    zone\\n    street\\n    building\\n    floor\\n    unit\\n    poBox\\n    postalCode\\n    city\\n    country {\\n      id\\n      name\\n      code\\n      nameEn\\n      nameAr\\n      iso3\\n    }\\n    activeType {\\n      label\\n      value\\n    }\\n    nasId\\n    systemId\\n    contactPersonType {\\n      label\\n      value\\n    }\\n    roleType\\n    state {\\n      label\\n      value\\n    }\\n  }\\n  branches {\\n    branchId\\n    branchReferenceNumber\\n    legalNameEn\\n    legalNameAr\\n    primaryEmail\\n    primaryMobile\\n  }\\n  contactChannels {\\n    contactChannelId\\n    contactChannelType {\\n      label\\n      value\\n    }\\n    value\\n    recommended\\n    state {\\n      label\\n      value\\n    }\\n  }\\n  certificates {\\n    certificateId\\n    issueDate\\n    certificateType {\\n      label\\n      value\\n    }\\n    subject\\n    taxType {\\n      label\\n      value\\n    }\\n    classification {\\n      label\\n      value\\n    }\\n    certificateValidity\\n    state {\\n      label\\n      value\\n    }\\n    supportingDocuments {\\n      supportingDocumentId\\n      function\\n      transactionType\\n      documentType\\n      documentId\\n      documentVersion\\n      documentName\\n      documentSize\\n      entityName\\n      entityGuid\\n      account {\\n        id\\n        name\\n      }\\n      contact {\\n        id\\n        name\\n      }\\n    }\\n  }\\n}","variables":{"tin":"${TIN}"},"operationName":"GetTaxpayerTinDetail"}`,
      params,
    );

    checkStatus(resp, 200);
    data = graphqlData(resp);
    correlation_vars.account = accountInput(data && data.getTaxpayerTinDetail);
    thinkTime();

    if (!correlation_vars.account.crNumber) {
      console.log(
        `GetTaxpayerTinDetail did not return the taxpayer account, skipping remaining steps. Body: ${resp.body}`,
      );
      return;
    }

    params = {
      headers: {
        "x-selected-tin": TIN,
        accept: `application/graphql-response+json, application/json`,
        "content-type": `application/json`,
        "x-locale": `en`,
        Origin: BASE_URL,
        Referer: `${BASE_URL}/en/${TIN}/services/vat-registration/guide`,
      },
    };

    url = `${BASE_URL}/api/graphql`;
    resp = timedRequest(
      "POST",
      url,
      `{"query":"\\n    mutation WebSaveVatRegistration($input: VatRegistrationInput!) {\\n  saveVatRegistration(input: $input) {\\n    ...VatRegistrationDetailFields\\n  }\\n}\\n    fragment TaxpayerFields on Taxpayer {\\n  avatarUrl\\n  email\\n  name\\n  userId\\n  tin\\n}\\nfragment TaxpayerProfileFields on TaxpayerProfile {\\n  taxpayerProfileId\\n  tin\\n  tinClosedFlag\\n  CRNumber\\n  QID\\n  country\\n  legalForm\\n  entityTypeValue\\n  legalNameEn\\n  legalNameAr\\n  contactDetailStatus\\n  taxpayerType\\n  taxpayerName\\n  entityStatus\\n  residencyStatus\\n  taxpayerCategory\\n  mociBusinessSubtype\\n  mociBusinessSubtypeValue\\n  externalEntityId\\n  registrationSourceType\\n  taxRegime\\n  taxRegimeValue\\n  licenseIssueDate\\n  licenseExpiryDate\\n  tradeNameEn\\n  tradeNameAr\\n  establishmentDate\\n  economicActivityQuestion\\n  regCapital\\n  numberOfBranchs\\n  establishmentEmail\\n  establishmentPhone\\n  taxPayerStatus\\n  businessActivities {\\n    businessActivityId\\n    taxpayerProfileId\\n    sectorNumber\\n    sectorNameEn\\n    sectorNameAr\\n    activityStartDate\\n    activityNumber\\n    activityCode\\n    activityDescEn\\n    activityDescAr\\n    activityStatus\\n    isicVersion\\n    isSourceMainActivity\\n  }\\n  ownerships {\\n    ownershipId\\n    taxpayerProfileId\\n    ownerType\\n    ownerNameEn\\n    ownerNameAr\\n    ownerIdType\\n    ownerId\\n    nationality\\n    ownershipRole\\n    shareHoldPercent\\n    votingPercent\\n    profitSharingPercent\\n  }\\n  linkedLicenses {\\n    linkedLicenseId\\n    taxpayerProfileId\\n    licenseNumber\\n    isLicenseFirstCRLater\\n  }\\n  addressInfo {\\n    addressInfoId\\n    taxpayerProfileId\\n    addressType\\n    zone\\n    street\\n    building\\n    floor\\n    unitNum\\n    poBox\\n    postalCode\\n    city\\n    country\\n  }\\n  signatoryRegisters {\\n    signatoryRegisterId\\n    taxpayerProfileId\\n    authorizedSignatory\\n    signatoryRole\\n    signatoryId\\n    authorityType\\n    authorityDate\\n    contactDetails\\n    Managers\\n    approvedIndividuals\\n  }\\n}\\nfragment SupportingDocumentFields on SupportingDocument {\\n  documentId\\n  fileName\\n  documentType\\n  documentOtherType\\n  documentTypeText\\n  documentVersion\\n  function\\n  transactionType\\n  applicationId\\n  fileType\\n  fileSize\\n  fileUrl\\n}\\nfragment VatRegistrationAddressFields on Address {\\n  country\\n  city\\n  postalCode\\n  poBox\\n  zone\\n  street\\n  building\\n  floor\\n  unitNumber\\n}\\nfragment VatRegistrationBankAccountFields on BankAccount {\\n  bankAccountId\\n  bankName\\n  bankIban\\n  branchInfo\\n  currency\\n}\\nfragment VatRegistrationBaseFields on VatRegistration {\\n  applicationId\\n  tin\\n  applicationType\\n  priority\\n  vatRegistrationNo\\n  applicant {\\n    ...TaxpayerFields\\n  }\\n  taxpayerProfile {\\n    taxpayerProfileId\\n    tin\\n    tinClosedFlag\\n    CRNumber\\n    QID\\n    country\\n    legalForm\\n    entityTypeValue\\n    legalNameEn\\n    legalNameAr\\n    contactDetailStatus\\n    taxpayerType\\n    taxpayerName\\n    entityStatus\\n    residencyStatus\\n    taxpayerCategory\\n    mociBusinessSubtype\\n    mociBusinessSubtypeValue\\n    externalEntityId\\n    registrationSourceType\\n    taxRegime\\n    taxRegimeValue\\n    licenseIssueDate\\n    licenseExpiryDate\\n    tradeNameEn\\n    tradeNameAr\\n    establishmentDate\\n    economicActivityQuestion\\n    regCapital\\n    numberOfBranchs\\n    establishmentEmail\\n    establishmentPhone\\n    taxPayerStatus\\n    businessActivities {\\n      businessActivityId\\n      taxpayerProfileId\\n      sectorNumber\\n      sectorNameEn\\n      sectorNameAr\\n      activityStartDate\\n      activityNumber\\n      activityCode\\n      activityDescEn\\n      activityDescAr\\n      activityStatus\\n      isicVersion\\n      isSourceMainActivity\\n    }\\n    ownerships {\\n      ownershipId\\n      taxpayerProfileId\\n      ownerType\\n      ownerNameEn\\n      ownerNameAr\\n      ownerIdType\\n      ownerId\\n      nationality\\n      ownershipRole\\n      shareHoldPercent\\n      votingPercent\\n      profitSharingPercent\\n    }\\n    linkedLicenses {\\n      linkedLicenseId\\n      taxpayerProfileId\\n      licenseNumber\\n      isLicenseFirstCRLater\\n    }\\n    addressInfo {\\n      addressInfoId\\n      taxpayerProfileId\\n      addressType\\n      zone\\n      street\\n      building\\n      floor\\n      unitNum\\n      poBox\\n      postalCode\\n      city\\n      country\\n    }\\n    signatoryRegisters {\\n      signatoryRegisterId\\n      taxpayerProfileId\\n      authorizedSignatory\\n      signatoryRole\\n      signatoryId\\n      authorityType\\n      authorityDate\\n      contactDetails\\n      Managers\\n      approvedIndividuals\\n    }\\n  }\\n  vatRegBasis\\n  type\\n  status\\n  riskLevel\\n  qualityAuditStatus\\n  uin\\n  vatRegistrationDate\\n  createdAt\\n  updatedAt\\n  submittedAt\\n}\\nfragment VatRegistrationDetailFields on VatRegistration {\\n  ...VatRegistrationBaseFields\\n  supportingDocuments {\\n    ...SupportingDocumentFields\\n  }\\n  vatApplicantType\\n  isVatGroupIntention\\n  annualTaxSupplies\\n  expectedTaxSupplies\\n  annualTaxExpenses\\n  thresholdEvaluationResult\\n  willExceedMandatoryThreshold\\n  turnoverTaxableSuppliesEvidence {\\n    ...SupportingDocumentFields\\n  }\\n  thresholdExceededDate\\n  vatLiabilityDate\\n  effectiveDate\\n  firstTaxableSupplyDate\\n  vatActivityType\\n  customVatActivityType\\n  natureOfSupplies\\n  isExemptSupplies\\n  address {\\n    ...VatRegistrationAddressFields\\n  }\\n  isImporter\\n  customsImporterCode\\n  customsImporterEvidence {\\n    ...SupportingDocumentFields\\n  }\\n  vatAccountingBasis\\n  vatReturnPeriod\\n  isDigitalCompliance\\n  bankAccount {\\n    ...VatRegistrationBankAccountFields\\n  }\\n  representativeRequired\\n  representative {\\n    ...VatRegistrationRepresentativeFields\\n  }\\n  reviewHistory {\\n    ...VatRegistrationReviewActivityFields\\n  }\\n  reviewResult {\\n    ...VatRegistrationReviewActivityFields\\n  }\\n  taxpayerProfile {\\n    ...TaxpayerProfileFields\\n  }\\n}\\nfragment VatRegistrationRepresentativeFields on Representative {\\n  tinOrCR\\n  name\\n  email\\n  phoneNum\\n  effectiveDate\\n}\\nfragment VatRegistrationReviewerFields on Reviewer {\\n  userId\\n  reviewerId\\n  name\\n  email\\n  avatarUrl\\n  role\\n  level\\n  taxRegime\\n}\\nfragment VatRegistrationReviewCommentFields on ReviewComment {\\n  commentId\\n  commentEn\\n  commentAr\\n}\\nfragment VatRegistrationReviewActivityFields on ReviewActivity {\\n  order\\n  reviewer {\\n    ...VatRegistrationReviewerFields\\n  }\\n  reviewLevel\\n  reviewedAt\\n  taskNo\\n  decision\\n  comment {\\n    ...VatRegistrationReviewCommentFields\\n  }\\n  commentDetails\\n  commentsOnFields {\\n    fieldName\\n    comment\\n    fieldValue\\n  }\\n  reassignTo {\\n    ...VatRegistrationReviewerFields\\n  }\\n}","variables":${JSON.stringify({ input: vatRegistrationInput(null, correlation_vars.account) })},"operationName":"WebSaveVatRegistration"}`,
      params,
    );

    checkStatus(resp, 200);
    data = graphqlData(resp);
    correlation_vars.applicationId =
      (data && data.saveVatRegistration && data.saveVatRegistration.applicationId) ||
      correlation_vars.draftApplicationId;
    thinkTime();

    if (!correlation_vars.applicationId) {
      console.log(
        `WebSaveVatRegistration did not return an application id, skipping remaining steps. Body: ${resp.body}`,
      );
      return;
    }

    params = {
      headers: {
        "x-selected-tin": TIN,
        accept: `application/graphql-response+json, application/json`,
        "content-type": `application/json`,
        "x-locale": `en`,
        Origin: BASE_URL,
        Referer: `${BASE_URL}/en/${TIN}/services/vat-registration/${correlation_vars.applicationId}/vat`,
      },
    };

    url = `${BASE_URL}/api/graphql`;
    resp = timedRequest(
      "POST",
      url,
      `{"query":"\\n    query WebGetVatRegistration($tin: String!, $regActionType: String, $applicationId: ID, $applicationStatus: ApplicationStatus = null) {\\n  getVatRegistration(\\n    tin: $tin\\n    regActionType: $regActionType\\n    applicationId: $applicationId\\n    applicationStatus: $applicationStatus\\n  ) {\\n    ...VatRegistrationDetailFields\\n  }\\n  getTaxpayerTinDetail(tin: $tin) {\\n    account {\\n      residentType\\n      primaryIdNumber\\n      taxRegime {\\n        value\\n      }\\n      legalNameEn\\n      legalNameAr\\n      tradeNameEn\\n      tradeNameAr\\n      legalFormEstablishment {\\n        value\\n      }\\n      establishmentDate\\n      licenseIssueDate\\n      licenseExpiryDate\\n      vatApplicantType\\n      mociBusinessSubtype {\\n        value\\n      }\\n    }\\n    contacts {\\n      email\\n      mobile\\n    }\\n  }\\n}\\n    fragment TaxpayerFields on Taxpayer {\\n  avatarUrl\\n  email\\n  name\\n  userId\\n  tin\\n}\\nfragment TaxpayerProfileFields on TaxpayerProfile {\\n  taxpayerProfileId\\n  tin\\n  tinClosedFlag\\n  CRNumber\\n  QID\\n  country\\n  legalForm\\n  entityTypeValue\\n  legalNameEn\\n  legalNameAr\\n  contactDetailStatus\\n  taxpayerType\\n  taxpayerName\\n  entityStatus\\n  residencyStatus\\n  taxpayerCategory\\n  mociBusinessSubtype\\n  mociBusinessSubtypeValue\\n  externalEntityId\\n  registrationSourceType\\n  taxRegime\\n  taxRegimeValue\\n  licenseIssueDate\\n  licenseExpiryDate\\n  tradeNameEn\\n  tradeNameAr\\n  establishmentDate\\n  economicActivityQuestion\\n  regCapital\\n  numberOfBranchs\\n  establishmentEmail\\n  establishmentPhone\\n  taxPayerStatus\\n  businessActivities {\\n    businessActivityId\\n    taxpayerProfileId\\n    sectorNumber\\n    sectorNameEn\\n    sectorNameAr\\n    activityStartDate\\n    activityNumber\\n    activityCode\\n    activityDescEn\\n    activityDescAr\\n    activityStatus\\n    isicVersion\\n    isSourceMainActivity\\n  }\\n  ownerships {\\n    ownershipId\\n    taxpayerProfileId\\n    ownerType\\n    ownerNameEn\\n    ownerNameAr\\n    ownerIdType\\n    ownerId\\n    nationality\\n    ownershipRole\\n    shareHoldPercent\\n    votingPercent\\n    profitSharingPercent\\n  }\\n  linkedLicenses {\\n    linkedLicenseId\\n    taxpayerProfileId\\n    licenseNumber\\n    isLicenseFirstCRLater\\n  }\\n  addressInfo {\\n    addressInfoId\\n    taxpayerProfileId\\n    addressType\\n    zone\\n    street\\n    building\\n    floor\\n    unitNum\\n    poBox\\n    postalCode\\n    city\\n    country\\n  }\\n  signatoryRegisters {\\n    signatoryRegisterId\\n    taxpayerProfileId\\n    authorizedSignatory\\n    signatoryRole\\n    signatoryId\\n    authorityType\\n    authorityDate\\n    contactDetails\\n    Managers\\n    approvedIndividuals\\n  }\\n}\\nfragment SupportingDocumentFields on SupportingDocument {\\n  documentId\\n  fileName\\n  documentType\\n  documentOtherType\\n  documentTypeText\\n  documentVersion\\n  function\\n  transactionType\\n  applicationId\\n  fileType\\n  fileSize\\n  fileUrl\\n}\\nfragment VatRegistrationAddressFields on Address {\\n  country\\n  city\\n  postalCode\\n  poBox\\n  zone\\n  street\\n  building\\n  floor\\n  unitNumber\\n}\\nfragment VatRegistrationBankAccountFields on BankAccount {\\n  bankAccountId\\n  bankName\\n  bankIban\\n  branchInfo\\n  currency\\n}\\nfragment VatRegistrationBaseFields on VatRegistration {\\n  applicationId\\n  tin\\n  applicationType\\n  priority\\n  vatRegistrationNo\\n  applicant {\\n    ...TaxpayerFields\\n  }\\n  taxpayerProfile {\\n    taxpayerProfileId\\n    tin\\n    tinClosedFlag\\n    CRNumber\\n    QID\\n    country\\n    legalForm\\n    entityTypeValue\\n    legalNameEn\\n    legalNameAr\\n    contactDetailStatus\\n    taxpayerType\\n    taxpayerName\\n    entityStatus\\n    residencyStatus\\n    taxpayerCategory\\n    mociBusinessSubtype\\n    mociBusinessSubtypeValue\\n    externalEntityId\\n    registrationSourceType\\n    taxRegime\\n    taxRegimeValue\\n    licenseIssueDate\\n    licenseExpiryDate\\n    tradeNameEn\\n    tradeNameAr\\n    establishmentDate\\n    economicActivityQuestion\\n    regCapital\\n    numberOfBranchs\\n    establishmentEmail\\n    establishmentPhone\\n    taxPayerStatus\\n    businessActivities {\\n      businessActivityId\\n      taxpayerProfileId\\n      sectorNumber\\n      sectorNameEn\\n      sectorNameAr\\n      activityStartDate\\n      activityNumber\\n      activityCode\\n      activityDescEn\\n      activityDescAr\\n      activityStatus\\n      isicVersion\\n      isSourceMainActivity\\n    }\\n    ownerships {\\n      ownershipId\\n      taxpayerProfileId\\n      ownerType\\n      ownerNameEn\\n      ownerNameAr\\n      ownerIdType\\n      ownerId\\n      nationality\\n      ownershipRole\\n      shareHoldPercent\\n      votingPercent\\n      profitSharingPercent\\n    }\\n    linkedLicenses {\\n      linkedLicenseId\\n      taxpayerProfileId\\n      licenseNumber\\n      isLicenseFirstCRLater\\n    }\\n    addressInfo {\\n      addressInfoId\\n      taxpayerProfileId\\n      addressType\\n      zone\\n      street\\n      building\\n      floor\\n      unitNum\\n      poBox\\n      postalCode\\n      city\\n      country\\n    }\\n    signatoryRegisters {\\n      signatoryRegisterId\\n      taxpayerProfileId\\n      authorizedSignatory\\n      signatoryRole\\n      signatoryId\\n      authorityType\\n      authorityDate\\n      contactDetails\\n      Managers\\n      approvedIndividuals\\n    }\\n  }\\n  vatRegBasis\\n  type\\n  status\\n  riskLevel\\n  qualityAuditStatus\\n  uin\\n  vatRegistrationDate\\n  createdAt\\n  updatedAt\\n  submittedAt\\n}\\nfragment VatRegistrationDetailFields on VatRegistration {\\n  ...VatRegistrationBaseFields\\n  supportingDocuments {\\n    ...SupportingDocumentFields\\n  }\\n  vatApplicantType\\n  isVatGroupIntention\\n  annualTaxSupplies\\n  expectedTaxSupplies\\n  annualTaxExpenses\\n  thresholdEvaluationResult\\n  willExceedMandatoryThreshold\\n  turnoverTaxableSuppliesEvidence {\\n    ...SupportingDocumentFields\\n  }\\n  thresholdExceededDate\\n  vatLiabilityDate\\n  effectiveDate\\n  firstTaxableSupplyDate\\n  vatActivityType\\n  customVatActivityType\\n  natureOfSupplies\\n  isExemptSupplies\\n  address {\\n    ...VatRegistrationAddressFields\\n  }\\n  isImporter\\n  customsImporterCode\\n  customsImporterEvidence {\\n    ...SupportingDocumentFields\\n  }\\n  vatAccountingBasis\\n  vatReturnPeriod\\n  isDigitalCompliance\\n  bankAccount {\\n    ...VatRegistrationBankAccountFields\\n  }\\n  representativeRequired\\n  representative {\\n    ...VatRegistrationRepresentativeFields\\n  }\\n  reviewHistory {\\n    ...VatRegistrationReviewActivityFields\\n  }\\n  reviewResult {\\n    ...VatRegistrationReviewActivityFields\\n  }\\n  taxpayerProfile {\\n    ...TaxpayerProfileFields\\n  }\\n}\\nfragment VatRegistrationRepresentativeFields on Representative {\\n  tinOrCR\\n  name\\n  email\\n  phoneNum\\n  effectiveDate\\n}\\nfragment VatRegistrationReviewerFields on Reviewer {\\n  userId\\n  reviewerId\\n  name\\n  email\\n  avatarUrl\\n  role\\n  level\\n  taxRegime\\n}\\nfragment VatRegistrationReviewCommentFields on ReviewComment {\\n  commentId\\n  commentEn\\n  commentAr\\n}\\nfragment VatRegistrationReviewActivityFields on ReviewActivity {\\n  order\\n  reviewer {\\n    ...VatRegistrationReviewerFields\\n  }\\n  reviewLevel\\n  reviewedAt\\n  taskNo\\n  decision\\n  comment {\\n    ...VatRegistrationReviewCommentFields\\n  }\\n  commentDetails\\n  commentsOnFields {\\n    fieldName\\n    comment\\n    fieldValue\\n  }\\n  reassignTo {\\n    ...VatRegistrationReviewerFields\\n  }\\n}","variables":${JSON.stringify({ applicationId: correlation_vars.applicationId, tin: TIN, regActionType: "VAT_REGISTRATION" })},"operationName":"WebGetVatRegistration"}`,
      params,
    );

    checkStatus(resp, 200);
    data = graphqlData(resp);
    if (data && data.getTaxpayerTinDetail && data.getTaxpayerTinDetail.account) {
      correlation_vars.account = fullAccountInput(data.getTaxpayerTinDetail);
    }
    correlation_vars.vatStep = {
      vatActivityType: "NON_RESIDENT_TAXABLE_SUPPLIES",
      vatAccountingBasis: "CASH_BASIS",
      isImporter: false,
      bankAccountId: "",
      firstTaxableSupplyDate: "2026-06-01T00:00:00.000Z",
      vatRegBasis: "NON_RESIDENT_TAXABLE_SUPPLY",
    };
    thinkTime();

    params = {
      headers: {
        "x-selected-tin": TIN,
        accept: `application/graphql-response+json, application/json`,
        "content-type": `application/json`,
        "x-locale": `en`,
        Origin: BASE_URL,
        Referer: `${BASE_URL}/en/${TIN}/services/vat-registration/${correlation_vars.applicationId}/vat`,
      },
    };

    url = `${BASE_URL}/api/graphql`;
    resp = timedRequest(
      "POST",
      url,
      `{"query":"\\n    mutation WebSaveVatRegistration($input: VatRegistrationInput!) {\\n  saveVatRegistration(input: $input) {\\n    ...VatRegistrationDetailFields\\n  }\\n}\\n    fragment TaxpayerFields on Taxpayer {\\n  avatarUrl\\n  email\\n  name\\n  userId\\n  tin\\n}\\nfragment TaxpayerProfileFields on TaxpayerProfile {\\n  taxpayerProfileId\\n  tin\\n  tinClosedFlag\\n  CRNumber\\n  QID\\n  country\\n  legalForm\\n  entityTypeValue\\n  legalNameEn\\n  legalNameAr\\n  contactDetailStatus\\n  taxpayerType\\n  taxpayerName\\n  entityStatus\\n  residencyStatus\\n  taxpayerCategory\\n  mociBusinessSubtype\\n  mociBusinessSubtypeValue\\n  externalEntityId\\n  registrationSourceType\\n  taxRegime\\n  taxRegimeValue\\n  licenseIssueDate\\n  licenseExpiryDate\\n  tradeNameEn\\n  tradeNameAr\\n  establishmentDate\\n  economicActivityQuestion\\n  regCapital\\n  numberOfBranchs\\n  establishmentEmail\\n  establishmentPhone\\n  taxPayerStatus\\n  businessActivities {\\n    businessActivityId\\n    taxpayerProfileId\\n    sectorNumber\\n    sectorNameEn\\n    sectorNameAr\\n    activityStartDate\\n    activityNumber\\n    activityCode\\n    activityDescEn\\n    activityDescAr\\n    activityStatus\\n    isicVersion\\n    isSourceMainActivity\\n  }\\n  ownerships {\\n    ownershipId\\n    taxpayerProfileId\\n    ownerType\\n    ownerNameEn\\n    ownerNameAr\\n    ownerIdType\\n    ownerId\\n    nationality\\n    ownershipRole\\n    shareHoldPercent\\n    votingPercent\\n    profitSharingPercent\\n  }\\n  linkedLicenses {\\n    linkedLicenseId\\n    taxpayerProfileId\\n    licenseNumber\\n    isLicenseFirstCRLater\\n  }\\n  addressInfo {\\n    addressInfoId\\n    taxpayerProfileId\\n    addressType\\n    zone\\n    street\\n    building\\n    floor\\n    unitNum\\n    poBox\\n    postalCode\\n    city\\n    country\\n  }\\n  signatoryRegisters {\\n    signatoryRegisterId\\n    taxpayerProfileId\\n    authorizedSignatory\\n    signatoryRole\\n    signatoryId\\n    authorityType\\n    authorityDate\\n    contactDetails\\n    Managers\\n    approvedIndividuals\\n  }\\n}\\nfragment SupportingDocumentFields on SupportingDocument {\\n  documentId\\n  fileName\\n  documentType\\n  documentOtherType\\n  documentTypeText\\n  documentVersion\\n  function\\n  transactionType\\n  applicationId\\n  fileType\\n  fileSize\\n  fileUrl\\n}\\nfragment VatRegistrationAddressFields on Address {\\n  country\\n  city\\n  postalCode\\n  poBox\\n  zone\\n  street\\n  building\\n  floor\\n  unitNumber\\n}\\nfragment VatRegistrationBankAccountFields on BankAccount {\\n  bankAccountId\\n  bankName\\n  bankIban\\n  branchInfo\\n  currency\\n}\\nfragment VatRegistrationBaseFields on VatRegistration {\\n  applicationId\\n  tin\\n  applicationType\\n  priority\\n  vatRegistrationNo\\n  applicant {\\n    ...TaxpayerFields\\n  }\\n  taxpayerProfile {\\n    taxpayerProfileId\\n    tin\\n    tinClosedFlag\\n    CRNumber\\n    QID\\n    country\\n    legalForm\\n    entityTypeValue\\n    legalNameEn\\n    legalNameAr\\n    contactDetailStatus\\n    taxpayerType\\n    taxpayerName\\n    entityStatus\\n    residencyStatus\\n    taxpayerCategory\\n    mociBusinessSubtype\\n    mociBusinessSubtypeValue\\n    externalEntityId\\n    registrationSourceType\\n    taxRegime\\n    taxRegimeValue\\n    licenseIssueDate\\n    licenseExpiryDate\\n    tradeNameEn\\n    tradeNameAr\\n    establishmentDate\\n    economicActivityQuestion\\n    regCapital\\n    numberOfBranchs\\n    establishmentEmail\\n    establishmentPhone\\n    taxPayerStatus\\n    businessActivities {\\n      businessActivityId\\n      taxpayerProfileId\\n      sectorNumber\\n      sectorNameEn\\n      sectorNameAr\\n      activityStartDate\\n      activityNumber\\n      activityCode\\n      activityDescEn\\n      activityDescAr\\n      activityStatus\\n      isicVersion\\n      isSourceMainActivity\\n    }\\n    ownerships {\\n      ownershipId\\n      taxpayerProfileId\\n      ownerType\\n      ownerNameEn\\n      ownerNameAr\\n      ownerIdType\\n      ownerId\\n      nationality\\n      ownershipRole\\n      shareHoldPercent\\n      votingPercent\\n      profitSharingPercent\\n    }\\n    linkedLicenses {\\n      linkedLicenseId\\n      taxpayerProfileId\\n      licenseNumber\\n      isLicenseFirstCRLater\\n    }\\n    addressInfo {\\n      addressInfoId\\n      taxpayerProfileId\\n      addressType\\n      zone\\n      street\\n      building\\n      floor\\n      unitNum\\n      poBox\\n      postalCode\\n      city\\n      country\\n    }\\n    signatoryRegisters {\\n      signatoryRegisterId\\n      taxpayerProfileId\\n      authorizedSignatory\\n      signatoryRole\\n      signatoryId\\n      authorityType\\n      authorityDate\\n      contactDetails\\n      Managers\\n      approvedIndividuals\\n    }\\n  }\\n  vatRegBasis\\n  type\\n  status\\n  riskLevel\\n  qualityAuditStatus\\n  uin\\n  vatRegistrationDate\\n  createdAt\\n  updatedAt\\n  submittedAt\\n}\\nfragment VatRegistrationDetailFields on VatRegistration {\\n  ...VatRegistrationBaseFields\\n  supportingDocuments {\\n    ...SupportingDocumentFields\\n  }\\n  vatApplicantType\\n  isVatGroupIntention\\n  annualTaxSupplies\\n  expectedTaxSupplies\\n  annualTaxExpenses\\n  thresholdEvaluationResult\\n  willExceedMandatoryThreshold\\n  turnoverTaxableSuppliesEvidence {\\n    ...SupportingDocumentFields\\n  }\\n  thresholdExceededDate\\n  vatLiabilityDate\\n  effectiveDate\\n  firstTaxableSupplyDate\\n  vatActivityType\\n  customVatActivityType\\n  natureOfSupplies\\n  isExemptSupplies\\n  address {\\n    ...VatRegistrationAddressFields\\n  }\\n  isImporter\\n  customsImporterCode\\n  customsImporterEvidence {\\n    ...SupportingDocumentFields\\n  }\\n  vatAccountingBasis\\n  vatReturnPeriod\\n  isDigitalCompliance\\n  bankAccount {\\n    ...VatRegistrationBankAccountFields\\n  }\\n  representativeRequired\\n  representative {\\n    ...VatRegistrationRepresentativeFields\\n  }\\n  reviewHistory {\\n    ...VatRegistrationReviewActivityFields\\n  }\\n  reviewResult {\\n    ...VatRegistrationReviewActivityFields\\n  }\\n  taxpayerProfile {\\n    ...TaxpayerProfileFields\\n  }\\n}\\nfragment VatRegistrationRepresentativeFields on Representative {\\n  tinOrCR\\n  name\\n  email\\n  phoneNum\\n  effectiveDate\\n}\\nfragment VatRegistrationReviewerFields on Reviewer {\\n  userId\\n  reviewerId\\n  name\\n  email\\n  avatarUrl\\n  role\\n  level\\n  taxRegime\\n}\\nfragment VatRegistrationReviewCommentFields on ReviewComment {\\n  commentId\\n  commentEn\\n  commentAr\\n}\\nfragment VatRegistrationReviewActivityFields on ReviewActivity {\\n  order\\n  reviewer {\\n    ...VatRegistrationReviewerFields\\n  }\\n  reviewLevel\\n  reviewedAt\\n  taskNo\\n  decision\\n  comment {\\n    ...VatRegistrationReviewCommentFields\\n  }\\n  commentDetails\\n  commentsOnFields {\\n    fieldName\\n    comment\\n    fieldValue\\n  }\\n  reassignTo {\\n    ...VatRegistrationReviewerFields\\n  }\\n}","variables":${JSON.stringify({ input: vatRegistrationInput(correlation_vars.applicationId, correlation_vars.account, correlation_vars.vatStep) })},"operationName":"WebSaveVatRegistration"}`,
      params,
    );

    checkStatus(resp, 200);
    thinkTime();

    params = {
      headers: {
        "x-selected-tin": TIN,
        accept: `application/graphql-response+json, application/json`,
        "content-type": `application/json`,
        "x-locale": `en`,
        Origin: BASE_URL,
        Referer: `${BASE_URL}/en/${TIN}/services/vat-registration/${correlation_vars.applicationId}/summary`,
      },
    };

    url = `${BASE_URL}/api/graphql`;
    resp = timedRequest(
      "POST",
      url,
      `{"query":"\\n    query GetUserDeclarationProfile {\\n  getUserProfile {\\n    email\\n    phoneNumber\\n    firstName\\n    lastName\\n    designation\\n  }\\n}\\n    ","operationName":"GetUserDeclarationProfile"}`,
      params,
    );

    checkStatus(resp, 200);
    thinkTime();

    // k6 builds the multipart body and sets its content-type and boundary.
    params = {
      headers: {
        "x-selected-tin": TIN,
        Accept: `*/*`,
        Origin: BASE_URL,
        Referer: `${BASE_URL}/en/${TIN}/services/vat-registration/${correlation_vars.applicationId}/vat`,
      },
    };

    url = `${BASE_URL}/api/document`;
    resp = timedRequest(
      "POST",
      url,
      {
        file: http.file(AUTH_DOC, AUTH_DOC_FILE_NAME, AUTH_DOC_CONTENT_TYPE),
        registrationId: correlation_vars.applicationId,
        documentType: "VAT_REP_FOREIGN_ID_PROOF",
      },
      params,
    );

    checkStatus(resp, 200);
    data = uploadedDocument(resp);
    correlation_vars.supportingDocuments = data
      ? [
          {
            documentId: data.documentId,
            fileName: data.fileName || AUTH_DOC_FILE_NAME,
            fileSize: data.fileSize || AUTH_DOC.byteLength,
            documentType: "VAT_REP_FOREIGN_ID_PROOF",
            documentOtherType: null,
            function: "Registration",
            transactionType: "Initial Taxpayer Registration",
            documentTypeText: "Foreign Reg Identity Proof",
          },
        ]
      : [];
    if (!data) {
      console.log(
        `Document upload did not return a documentId. Body: ${resp.body}`,
      );
    }
    thinkTime();

    // k6 builds the multipart body and sets its content-type and boundary.
    params = {
      headers: {
        "x-selected-tin": TIN,
        Accept: `*/*`,
        Origin: BASE_URL,
        Referer: `${BASE_URL}/en/${TIN}/services/vat-registration/${correlation_vars.applicationId}/vat`,
      },
    };

    url = `${BASE_URL}/api/document`;
    resp = timedRequest(
      "POST",
      url,
      {
        file: http.file(AUTH_DOC, AUTH_DOC_FILE_NAME, AUTH_DOC_CONTENT_TYPE),
        registrationId: correlation_vars.applicationId,
        documentType: "EVIDENCE_OF_FIRST_TAXABLE_SUPPLY",
      },
      params,
    );

    checkStatus(resp, 200);
    thinkTime();

    params = {
      headers: {
        "x-selected-tin": TIN,
        accept: `application/graphql-response+json, application/json`,
        "content-type": `application/json`,
        "x-locale": `en`,
        Origin: BASE_URL,
        Referer: `${BASE_URL}/en/${TIN}/services/vat-registration/${correlation_vars.applicationId}/vat`,
      },
    };

    url = `${BASE_URL}/api/graphql`;
    resp = timedRequest(
      "POST",
      url,
      `{"query":"\\n    mutation WebSaveVatRegistration($input: VatRegistrationInput!) {\\n  saveVatRegistration(input: $input) {\\n    ...VatRegistrationDetailFields\\n  }\\n}\\n    fragment TaxpayerFields on Taxpayer {\\n  avatarUrl\\n  email\\n  name\\n  userId\\n  tin\\n}\\nfragment TaxpayerProfileFields on TaxpayerProfile {\\n  taxpayerProfileId\\n  tin\\n  tinClosedFlag\\n  CRNumber\\n  QID\\n  country\\n  legalForm\\n  entityTypeValue\\n  legalNameEn\\n  legalNameAr\\n  contactDetailStatus\\n  taxpayerType\\n  taxpayerName\\n  entityStatus\\n  residencyStatus\\n  taxpayerCategory\\n  mociBusinessSubtype\\n  mociBusinessSubtypeValue\\n  externalEntityId\\n  registrationSourceType\\n  taxRegime\\n  taxRegimeValue\\n  licenseIssueDate\\n  licenseExpiryDate\\n  tradeNameEn\\n  tradeNameAr\\n  establishmentDate\\n  economicActivityQuestion\\n  regCapital\\n  numberOfBranchs\\n  establishmentEmail\\n  establishmentPhone\\n  taxPayerStatus\\n  businessActivities {\\n    businessActivityId\\n    taxpayerProfileId\\n    sectorNumber\\n    sectorNameEn\\n    sectorNameAr\\n    activityStartDate\\n    activityNumber\\n    activityCode\\n    activityDescEn\\n    activityDescAr\\n    activityStatus\\n    isicVersion\\n    isSourceMainActivity\\n  }\\n  ownerships {\\n    ownershipId\\n    taxpayerProfileId\\n    ownerType\\n    ownerNameEn\\n    ownerNameAr\\n    ownerIdType\\n    ownerId\\n    nationality\\n    ownershipRole\\n    shareHoldPercent\\n    votingPercent\\n    profitSharingPercent\\n  }\\n  linkedLicenses {\\n    linkedLicenseId\\n    taxpayerProfileId\\n    licenseNumber\\n    isLicenseFirstCRLater\\n  }\\n  addressInfo {\\n    addressInfoId\\n    taxpayerProfileId\\n    addressType\\n    zone\\n    street\\n    building\\n    floor\\n    unitNum\\n    poBox\\n    postalCode\\n    city\\n    country\\n  }\\n  signatoryRegisters {\\n    signatoryRegisterId\\n    taxpayerProfileId\\n    authorizedSignatory\\n    signatoryRole\\n    signatoryId\\n    authorityType\\n    authorityDate\\n    contactDetails\\n    Managers\\n    approvedIndividuals\\n  }\\n}\\nfragment SupportingDocumentFields on SupportingDocument {\\n  documentId\\n  fileName\\n  documentType\\n  documentOtherType\\n  documentTypeText\\n  documentVersion\\n  function\\n  transactionType\\n  applicationId\\n  fileType\\n  fileSize\\n  fileUrl\\n}\\nfragment VatRegistrationAddressFields on Address {\\n  country\\n  city\\n  postalCode\\n  poBox\\n  zone\\n  street\\n  building\\n  floor\\n  unitNumber\\n}\\nfragment VatRegistrationBankAccountFields on BankAccount {\\n  bankAccountId\\n  bankName\\n  bankIban\\n  branchInfo\\n  currency\\n}\\nfragment VatRegistrationBaseFields on VatRegistration {\\n  applicationId\\n  tin\\n  applicationType\\n  priority\\n  vatRegistrationNo\\n  applicant {\\n    ...TaxpayerFields\\n  }\\n  taxpayerProfile {\\n    taxpayerProfileId\\n    tin\\n    tinClosedFlag\\n    CRNumber\\n    QID\\n    country\\n    legalForm\\n    entityTypeValue\\n    legalNameEn\\n    legalNameAr\\n    contactDetailStatus\\n    taxpayerType\\n    taxpayerName\\n    entityStatus\\n    residencyStatus\\n    taxpayerCategory\\n    mociBusinessSubtype\\n    mociBusinessSubtypeValue\\n    externalEntityId\\n    registrationSourceType\\n    taxRegime\\n    taxRegimeValue\\n    licenseIssueDate\\n    licenseExpiryDate\\n    tradeNameEn\\n    tradeNameAr\\n    establishmentDate\\n    economicActivityQuestion\\n    regCapital\\n    numberOfBranchs\\n    establishmentEmail\\n    establishmentPhone\\n    taxPayerStatus\\n    businessActivities {\\n      businessActivityId\\n      taxpayerProfileId\\n      sectorNumber\\n      sectorNameEn\\n      sectorNameAr\\n      activityStartDate\\n      activityNumber\\n      activityCode\\n      activityDescEn\\n      activityDescAr\\n      activityStatus\\n      isicVersion\\n      isSourceMainActivity\\n    }\\n    ownerships {\\n      ownershipId\\n      taxpayerProfileId\\n      ownerType\\n      ownerNameEn\\n      ownerNameAr\\n      ownerIdType\\n      ownerId\\n      nationality\\n      ownershipRole\\n      shareHoldPercent\\n      votingPercent\\n      profitSharingPercent\\n    }\\n    linkedLicenses {\\n      linkedLicenseId\\n      taxpayerProfileId\\n      licenseNumber\\n      isLicenseFirstCRLater\\n    }\\n    addressInfo {\\n      addressInfoId\\n      taxpayerProfileId\\n      addressType\\n      zone\\n      street\\n      building\\n      floor\\n      unitNum\\n      poBox\\n      postalCode\\n      city\\n      country\\n    }\\n    signatoryRegisters {\\n      signatoryRegisterId\\n      taxpayerProfileId\\n      authorizedSignatory\\n      signatoryRole\\n      signatoryId\\n      authorityType\\n      authorityDate\\n      contactDetails\\n      Managers\\n      approvedIndividuals\\n    }\\n  }\\n  vatRegBasis\\n  type\\n  status\\n  riskLevel\\n  qualityAuditStatus\\n  uin\\n  vatRegistrationDate\\n  createdAt\\n  updatedAt\\n  submittedAt\\n}\\nfragment VatRegistrationDetailFields on VatRegistration {\\n  ...VatRegistrationBaseFields\\n  supportingDocuments {\\n    ...SupportingDocumentFields\\n  }\\n  vatApplicantType\\n  isVatGroupIntention\\n  annualTaxSupplies\\n  expectedTaxSupplies\\n  annualTaxExpenses\\n  thresholdEvaluationResult\\n  willExceedMandatoryThreshold\\n  turnoverTaxableSuppliesEvidence {\\n    ...SupportingDocumentFields\\n  }\\n  thresholdExceededDate\\n  vatLiabilityDate\\n  effectiveDate\\n  firstTaxableSupplyDate\\n  vatActivityType\\n  customVatActivityType\\n  natureOfSupplies\\n  isExemptSupplies\\n  address {\\n    ...VatRegistrationAddressFields\\n  }\\n  isImporter\\n  customsImporterCode\\n  customsImporterEvidence {\\n    ...SupportingDocumentFields\\n  }\\n  vatAccountingBasis\\n  vatReturnPeriod\\n  isDigitalCompliance\\n  bankAccount {\\n    ...VatRegistrationBankAccountFields\\n  }\\n  representativeRequired\\n  representative {\\n    ...VatRegistrationRepresentativeFields\\n  }\\n  reviewHistory {\\n    ...VatRegistrationReviewActivityFields\\n  }\\n  reviewResult {\\n    ...VatRegistrationReviewActivityFields\\n  }\\n  taxpayerProfile {\\n    ...TaxpayerProfileFields\\n  }\\n}\\nfragment VatRegistrationRepresentativeFields on Representative {\\n  tinOrCR\\n  name\\n  email\\n  phoneNum\\n  effectiveDate\\n}\\nfragment VatRegistrationReviewerFields on Reviewer {\\n  userId\\n  reviewerId\\n  name\\n  email\\n  avatarUrl\\n  role\\n  level\\n  taxRegime\\n}\\nfragment VatRegistrationReviewCommentFields on ReviewComment {\\n  commentId\\n  commentEn\\n  commentAr\\n}\\nfragment VatRegistrationReviewActivityFields on ReviewActivity {\\n  order\\n  reviewer {\\n    ...VatRegistrationReviewerFields\\n  }\\n  reviewLevel\\n  reviewedAt\\n  taskNo\\n  decision\\n  comment {\\n    ...VatRegistrationReviewCommentFields\\n  }\\n  commentDetails\\n  commentsOnFields {\\n    fieldName\\n    comment\\n    fieldValue\\n  }\\n  reassignTo {\\n    ...VatRegistrationReviewerFields\\n  }\\n}","variables":${JSON.stringify({ input: vatRegistrationInput(correlation_vars.applicationId, correlation_vars.account, { ...correlation_vars.vatStep, supportingDocuments: correlation_vars.supportingDocuments }) })},"operationName":"WebSaveVatRegistration"}`,
      params,
    );

    checkStatus(resp, 200);
    thinkTime();

    params = {
      headers: {
        "x-selected-tin": TIN,
        accept: `application/graphql-response+json, application/json`,
        "content-type": `application/json`,
        "x-locale": `en`,
        Origin: BASE_URL,
        Referer: `${BASE_URL}/en/${TIN}/services/vat-registration/${correlation_vars.applicationId}/summary`,
      },
    };

    url = `${BASE_URL}/api/graphql`;
    resp = timedRequest(
      "POST",
      url,
      `{"query":"\\n    query GetUserDeclarationProfile {\\n  getUserProfile {\\n    email\\n    phoneNumber\\n    firstName\\n    lastName\\n    designation\\n  }\\n}\\n    ","operationName":"GetUserDeclarationProfile"}`,
      params,
    );

    checkStatus(resp, 200);
    thinkTime();
  });
}
