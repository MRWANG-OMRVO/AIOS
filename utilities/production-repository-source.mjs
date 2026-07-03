import { readFile } from "node:fs/promises";
import path from "node:path";

async function readWorkspaceFile(relativePath) {
  return readFile(path.join(process.cwd(), relativePath), "utf8");
}

function getTableValue(markdown, fieldName) {
  const escapedField = fieldName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`\\|\\s*${escapedField}\\s*\\|\\s*([^|]+?)\\s*\\|`);
  const match = markdown.match(pattern);
  return match ? match[1].replaceAll("`", "").trim() : "";
}

function getSectionText(markdown, heading) {
  const pattern = new RegExp(`## ${heading}\\s+([\\s\\S]*?)(?:\\n## |$)`);
  const match = markdown.match(pattern);
  return match ? match[1].trim() : "";
}

function getBulletItems(markdown, heading) {
  return getSectionText(markdown, heading)
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("- "))
    .map((line) => line.slice(2).trim());
}

async function getBrandLibrarySource() {
  const [brand, strategy] = await Promise.all([
    readWorkspaceFile("24_BRAND_LIBRARY/Brand-000001/brand.md"),
    readWorkspaceFile("24_BRAND_LIBRARY/Brand-000001/strategy.md")
  ]);

  const brandName = getTableValue(brand, "Brand Name");
  const mission = getTableValue(strategy, "Mission");
  const vision = getTableValue(strategy, "Vision");
  const values = getTableValue(strategy, "Core Values");
  const positioning = getTableValue(strategy, "Brand Positioning");
  const slogan = getTableValue(strategy, "Brand Slogan");
  const principle = getSectionText(strategy, "Strategy Principle");
  const version = getTableValue(strategy, "Version");
  const lifecycle = getTableValue(strategy, "Lifecycle");

  return {
    "brand.homepage.identity": {
      displayName: brandName,
      homeLabel: `${brandName} home`,
      footerSummary: positioning,
      copyright: `${brandName} ${version}`,
      navigation: [],
      footerLinks: []
    },
    "brand.homepage.hero": {
      eyebrow: slogan,
      title: brandName,
      description: principle,
      primaryAction: { label: "Products", href: "/products" },
      secondaryAction: { label: "Brand", href: "/brand" }
    },
    "brand.homepage.introduction": {
      eyebrow: "Brand",
      title: positioning,
      description: principle,
      metrics: [
        { value: lifecycle, label: "Lifecycle" },
        { value: version, label: "Version" }
      ],
      mission,
      vision,
      values
    }
  };
}

async function getBrandRepositorySource() {
  const strategy = await readWorkspaceFile("24_BRAND_LIBRARY/Brand-000001/strategy.md");
  const positioning = getTableValue(strategy, "Brand Positioning");
  const principle = getSectionText(strategy, "Strategy Principle");
  const values = getTableValue(strategy, "Core Values").split(";").map((item) => item.trim()).filter(Boolean);

  return {
    "brand.homepage.technology": {
      eyebrow: "Technology",
      title: positioning,
      description: principle,
      mediaLabel: getTableValue(strategy, "Brand Personality"),
      features: values
    }
  };
}

async function getProductObject(productId) {
  const [product, specification] = await Promise.all([
    readWorkspaceFile(`24_PRODUCT_LIBRARY/${productId}/product.md`),
    readWorkspaceFile(`24_PRODUCT_LIBRARY/${productId}/specification.md`)
  ]);

  return {
    category: getTableValue(product, "Product Type"),
    title: getTableValue(product, "Product Name"),
    description: getSectionText(product, "Description"),
    mediaLabel: getTableValue(product, "Product Line"),
    specification: [
      { label: "Product ID", value: getTableValue(product, "Product ID") },
      { label: "Lifecycle", value: getTableValue(product, "Lifecycle") },
      { label: "Version", value: getTableValue(product, "Version") },
      { label: "Net Content", value: getTableValue(specification, "Net Content") }
    ].filter((item) => item.value)
  };
}

async function getProductLibrarySource() {
  const [productOne, productTwo] = await Promise.all([
    getProductObject("Product-000001"),
    getProductObject("Product-000002")
  ]);

  return {
    "product.homepage.featured.001": productOne,
    "product.homepage.featured.002": productTwo
  };
}

async function getProductRepositorySource() {
  const [productOneCompliance, productTwoSpecification] = await Promise.all([
    readWorkspaceFile("24_PRODUCT_LIBRARY/Product-000001/compliance.md"),
    readWorkspaceFile("24_PRODUCT_LIBRARY/Product-000002/specification.md")
  ]);

  return {
    "product.homepage.featured.meta": {
      eyebrow: "Products",
      title: "Product Center",
      action: { label: "View Products", href: "/products" }
    },
    "product.homepage.compliance.scope": {
      contextLabel: [
        ...getBulletItems(productOneCompliance, "Compliance Records"),
        ...getBulletItems(productTwoSpecification, "Compliance Specification")
      ].filter(Boolean).join(" ")
    }
  };
}

async function getComplianceReferenceSource() {
  const compliance = await readWorkspaceFile("24_PRODUCT_LIBRARY/Product-000001/compliance.md");
  const records = getBulletItems(compliance, "Compliance Records");

  return {
    "compliance.homepage.summary": {
      eyebrow: "Compliance",
      title: "Quality & Compliance",
      action: { label: "Compliance", href: "/compliance" },
      items: records.map((record, index) => ({
        code: String(index + 1).padStart(2, "0"),
        title: record.split(":")[0] || "Compliance Record",
        description: record
      }))
    }
  };
}

async function getAssetObject(assetId) {
  const asset = await readWorkspaceFile(`26_DIGITAL_ASSET_LIBRARY/${assetId}/asset.md`);

  return {
    type: getTableValue(asset, "Asset Type"),
    title: getTableValue(asset, "Asset Name"),
    href: "/downloads",
    version: getTableValue(asset, "Asset Version"),
    status: getTableValue(asset, "Approval Status")
  };
}

async function getDigitalAssetLibrarySource() {
  const [logoAsset, colorAsset, mediaAsset] = await Promise.all([
    getAssetObject("Asset-000001"),
    getAssetObject("Asset-000002"),
    getAssetObject("Asset-000003")
  ]);

  return {
    "asset.homepage.hero.visual": {
      label: logoAsset.title,
      alt: logoAsset.type
    },
    "asset.homepage.downloads": {
      eyebrow: "Downloads",
      title: "Download Center",
      description: "Digital asset references are provided by Digital Asset Library metadata.",
      items: [logoAsset, colorAsset, mediaAsset]
    }
  };
}

const sourceBuilders = {
  brandLibrary: getBrandLibrarySource,
  brandRepository: getBrandRepositorySource,
  productLibrary: getProductLibrarySource,
  productRepository: getProductRepositorySource,
  digitalAssetLibrary: getDigitalAssetLibrarySource,
  complianceReference: getComplianceReferenceSource
};

export async function getProductionRepositorySource(source) {
  const builder = sourceBuilders[source];

  if (!builder) {
    throw new Error(`Production repository source is not configured: ${source}`);
  }

  return builder();
}
