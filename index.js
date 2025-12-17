const axios = require("axios");

const URL = "https://adminapi.posapt.com/api/inventory";

const TOKEN = `eyJhbGciOiJSUzI1NiIsImtpZCI6IkM1QTk0QkE3NjZERTRCNjA0MDhBNjkxQUJDQTNFQzFEIiwidHlwIjoiYXQrand0In0.eyJpc3MiOiJodHRwczovL2lkZW50aXR5YXBpLnBvc2FwdC5jb20iLCJuYmYiOjE3NjU0MjU4MDUsImlhdCI6MTc2NTQyNTgwNSwiZXhwIjoxNzY1NTEyMjA1LCJhdWQiOiJwb2ludG9mc2FsZXdlYiIsInNjb3BlIjpbInBvaW50b2ZzYWxld2ViIl0sImFtciI6WyJwd2QiXSwiY2xpZW50X2lkIjoicG9pbnRvZnNhbGV3ZWJfY2xpZW50LnZvbGdhaS5jb20iLCJzdWIiOiI3NzFkOGFkMC03YmU2LTQ1YjUtOTgxYS1mN2NlZTUxMDk4YmUiLCJhdXRoX3RpbWUiOjE3NjU0MjU4MDUsImlkcCI6ImxvY2FsIiwiVXNlckRldGFpbHMiOiJ7XHUwMDIyQ291bnRyeUlkXHUwMDIyOm51bGwsXHUwMDIyQ291bnRyeVBob25lTnVtYmVyUHJlZml4SWRcdTAwMjI6bnVsbCxcdTAwMjJJZFx1MDAyMjpudWxsLFx1MDAyMkNpdHlJZFx1MDAyMjpudWxsLFx1MDAyMlN0YXRlSWRcdTAwMjI6bnVsbCxcdTAwMjJSb2xlSWRcdTAwMjI6bnVsbCxcdTAwMjJJc0FjdGl2ZVx1MDAyMjpmYWxzZSxcdTAwMjJQT1NUYWJEZWZhdWx0U2NyZWVuTmFtZVx1MDAyMjpudWxsLFx1MDAyMkVuYWJsZUxvZ2luUGluQ29kZVBvcFVwU2NyZWVuXHUwMDIyOmZhbHNlLFx1MDAyMkxvZ2luUGluQXV0b0xvZ09mZkludGVydmFsXHUwMDIyOm51bGwsXHUwMDIyTG9naW5QaW5Db2RlXHUwMDIyOm51bGwsXHUwMDIyVXNlcklkXHUwMDIyOlx1MDAyMjc3MWQ4YWQwLTdiZTYtNDViNS05ODFhLWY3Y2VlNTEwOThiZVx1MDAyMixcdTAwMjJOYW1lXHUwMDIyOlx1MDAyMk9wZXJhdG9yXHUwMDIyLFx1MDAyMkVtYWlsXHUwMDIyOlx1MDAyMm1hbmRpcGtoYXRyaUBnbWFpbC5jb21cdTAwMjIsXHUwMDIyUGhvbmVOdW1iZXJcdTAwMjI6XHUwMDIyMDQxMDkzNjI5OFx1MDAyMixcdTAwMjJJc0FkbWluXHUwMDIyOmZhbHNlLFx1MDAyMkNvdW50cnlQaG9uZU51bWJlclByZWZpeFx1MDAyMjpudWxsLFx1MDAyMkltYWdlXHUwMDIyOm51bGwsXHUwMDIyR29vZ2xlSW1hZ2VcdTAwMjI6bnVsbCxcdTAwMjJDb3VudHJ5Q29kZVx1MDAyMjpudWxsLFx1MDAyMklzVHdvRkFFbmFibGVkXHUwMDIyOmZhbHNlLFx1MDAyMkFkZHJlc3NcdTAwMjI6bnVsbCxcdTAwMjJQb3N0YWxDb2RlXHUwMDIyOm51bGwsXHUwMDIyVXNlclR5cGVJZFx1MDAyMjpudWxsLFx1MDAyMklzUHVzaE5vdGlmaWNhdGlvbkVuYWJsZWRcdTAwMjI6ZmFsc2UsXHUwMDIyRGF0ZU9mQmlydGhcdTAwMjI6bnVsbCxcdTAwMjJGQ01Ub2tlblZpZXdNb2RlbHNcdTAwMjI6W3tcdTAwMjJGQ01Ub2tlblx1MDAyMjpcdTAwMjJkT19uVS1HcVNudUFnY0hiT2lzTmJZOkFQQTkxYkhZcTVFNjV1ZHBhVU1Pek5sZGFFdDl4Rk5vb0pKcWFBaG1WT2MzQTJPU21MVU9oSDB0NmdsUjVmMHhvUDFEWjR6QkliT0o0b3NtTGhxS3oyN195NzY0VkhlN2NJRmljeW9UZWVYWWNacEJjYVQtN0h3XHUwMDIyLFx1MDAyMlVzZXJJZFx1MDAyMjpcdTAwMjI3NzFkOGFkMC03YmU2LTQ1YjUtOTgxYS1mN2NlZTUxMDk4YmVcdTAwMjIsXHUwMDIyQ2hhbm5lbFBsYXRmbGF0Zm9ybVx1MDAyMjoyfV19IiwiTmFtZSI6Ik9wZXJhdG9yIiwiRW1haWwiOiJtYW5kaXBraGF0cmlAZ21haWwuY29tIiwiUGhvbmVOdW1iZXIiOiIwNDEwOTM2Mjk4IiwiVXNlcklkIjoiNzcxZDhhZDAtN2JlNi00NWI1LTk4MWEtZjdjZWU1MTA5OGJlIiwianRpIjoiRTk4MTc0NTdFOUVGQUE3N0RBQkMyMzZEMkZFOEM0NDkifQ.aH2rimsv_KPf93193O9lKzp1VIAqGqDAu62GcCnNI3F2vnoBVCYnNyOBMZuKU79E_u-3aVwNqLKzxVLo0CuLwCDEphpYFaBrY9OHaXJO5ok1fRUdFBLaAJeW8N4VWYF9H4ww3lV40Rrir5ahQHK0oA7eUy8hIhCwpcYHRp3_mHjsRygn5ndw8TdwVjLywAL4T44ftg_NTUaufYlwLlTrZ1kqsN1lJs-2nVEHB_EZgsoVgcNqyDC7D3xvkdZUJ_XY-sbHGJqeyEFlgfz325iC_mnc1sYI5joPGnio094_DIAwIQQd69H4ss04nEyGiAmdmVQ0rNbrz0H7IcxXeQ5iwg`;

const getProducts = async () => {
  try {
    const data = await axios.post(
      `${URL}/getAllProducts`,
      {
        ExternalFilter: {
          CategoryId: "",
          SupplierId: "",
          BrandId: "",
          StatusId: "",
        },
        Page: 1,
        PageSize: 3393 ,
      },
      {
        headers: {
          channelPlatform: "POSWeb",
          Authorization: `Bearer ${TOKEN}`,
          Storeid: "9c6ebfd7-e204-48b1-036f-08dd6f2b230d",
          Userid: "05a9b09c-68e9-4999-b5bb-a5b586040ffb",
        },
      }
    );
    return data.data.data;
  } catch (error) {
    console.log(error);
  }
};

const getSingleProduct = async (id) => {
  try {
    const response = await axios.get(`${URL}/editProduct/${id}`, {
      headers: {
        channelPlatform: "POSWeb",
        Authorization: `Bearer ${TOKEN}`,
        Storeid: "9c6ebfd7-e204-48b1-036f-08dd6f2b230d",
        Userid: "05a9b09c-68e9-4999-b5bb-a5b586040ffb",
      },
    });

    return response.data;
  } catch (error) {
    console.log(error);
    return null;
  }
};

const getDeletedIds = (original = [], updated = []) => {
  const updatedIds = new Set(updated.map((i) => i.id));
  return original.filter((i) => !updatedIds.has(i.id)).map((i) => i.id);
};

const sanitizeProductForUpdate = (product) => {
  if (!product) throw new Error("Product is required");

  return {
    Id: product.id || product.Id,

    code: product.code,
    name: product.name,
    slug: product.slug,

    Description: product.description ?? product.Description ?? "<p></p>",

    brandId: product.brandId ?? "",
    productCategoryId: product.productCategoryId,
    salesTaxId: product.salesTaxId,
    purchaseTaxId: product.purchaseTaxId ?? "",
    allergens: product.allergens ?? "",

    docketGroupId: product.docketGroupId ?? "",

    productTypeId: product.productTypeId,
    productPriceTypeId: product.productPriceTypeId,

    isActive: product.isActive,

    productVariations:
      product.productVariations?.map((v) => ({
        id: v.id,
        code: v.code,
        unitPrice: v.unitPrice,
        name: v.name,
        labelName: v.labelName,
        stockCount: v.stockCount,
        minimumStockAlertCount: v.minimumStockAlertCount,
        maximumStockAlertCount: v.maximumStockAlertCount,
        calories: v.calories,
        isDefault: v.isDefault,
        isActive: v.isActive,
        hasVariablePrice: v.hasVariablePrice,
        barCodeImage: v.barCodeImage,
        barCodeNumber: v.barCodeNumber,
        expiryDate: v.expiryDate,
        estimatedTime: v.estimatedTime,
        serviceGender: v.serviceGender,
        sortOrder: v.sortOrder,
        imagePath: v.imagePath,

        productVariationChannelPrices: v.productVariationChannelPrices ?? [],
        productVariationBatchStocks: v.productVariationBatchStocks ?? [],
        productVariationSuppliers: v.productVariationSuppliers ?? [],

        productVariationRawIngredientModifierGroup:
          v.productVariationRawIngredientModifierGroup ?? null,

        productVariationSpiceChoiceModifierGroup:
          v.productVariationSpiceChoiceModifierGroup ?? null,

        productVariationModifierGroups: v.productVariationModifierGroups ?? [],

        modifierGroups: v.modifierGroups ?? [],
        ServiceGender: v.ServiceGender ?? "",
      })) ?? [],

    ProductMacros: product.productMacros ?? [],

    addOnProducts: product.addOnProducts ?? [],

    DeletedAddOnProductsIds: product.DeletedAddOnProductsIds ?? [],
    DeletedProductVariationsIds: product.DeletedProductVariationsIds ?? null,
    DeletedProductMacrosIds: product.DeletedProductMacrosIds ?? null,
    DeletedProductVariationSuppliersIds:
      product.DeletedProductVariationSuppliersIds ?? [],

    IsImageDeleted: product.IsImageDeleted ?? false,

    productSpiceChoices: product.productSpiceChoices ?? [],
    DeletedProductSpiceChoiceIds: product.DeletedProductSpiceChoiceIds ?? [],
    DeletedProductVariationIngredientsIds:
      product.DeletedProductVariationIngredientsIds ?? [],
    DeletedProductVariationsServiceItemIds:
      product.DeletedProductVariationsServiceItemIds ?? [],
    DeletedProductVariationSpiceChoicesIds:
      product.DeletedProductVariationSpiceChoicesIds ?? [],

    ProductColors: product.ProductColors ?? [],
    ProductCustomAttributes: product.ProductCustomAttributes ?? [],
    productCustomAttributeDescription:
      product.productCustomAttributeDescription ?? [],
  };
};

const createUpdateProduct = async (product) => {
  const formData = new FormData();
  formData.append("Request", JSON.stringify(product));

  try {
    const response = await axios.post(`${URL}/createUpdateProducts`, formData, {
      headers: {
        channelPlatform: "POSWeb",
        Authorization: `Bearer ${TOKEN}`,
        Storeid: "9c6ebfd7-e204-48b1-036f-08dd6f2b230d",
        Userid: "05a9b09c-68e9-4999-b5bb-a5b586040ffb",
      },
    });
    return response.data;
  } catch (error) {
    console.log(error.response?.data || error);
    return null;
  }
};

const getProductAddSectionList = async () => {
  try {
    const response = await axios.get(`${URL}/getAllProductAddSectionList`, {
      headers: {
        channelPlatform: "POSWeb",
        Authorization: `Bearer ${TOKEN}`,
        Storeid: "9c6ebfd7-e204-48b1-036f-08dd6f2b230d",
        Userid: "05a9b09c-68e9-4999-b5bb-a5b586040ffb",
      },
    });
    return response.data;
  } catch (error) {
    console.log(error);
    return null;
  }
};

async function main() {
  const allProducts = await getProducts();
  const addSectionList = await getProductAddSectionList();

  if (!addSectionList || !addSectionList.channels) {
    console.error("Could not retrieve channel information.");
    return;
  }

  const onlineOrderChannel = addSectionList.channels.find(
    (channel) => channel.value === "Online Order"
  );

  if (!onlineOrderChannel) {
    console.error("Online Order channel not found.");
    return;
  }

  const onlineOrderChannelId = onlineOrderChannel.id;

  for (const p of allProducts) {
    if (p.image === "") {
      console.log(`Processing product ${p.id} - ${p.name}`);
      const originalProduct = await getSingleProduct(p.id);

      if (!originalProduct) {
        console.log(
          `Skipping product ${p.id} as its details could not be fetched.`
        );
        continue;
      }

      const updatedProduct = JSON.parse(JSON.stringify(originalProduct));

      if (
        updatedProduct.productVariations &&
        updatedProduct.productVariations.length > 0
      ) {
        updatedProduct.productVariations = updatedProduct.productVariations.map(
          (variation) => {
            if (
              variation.productVariationChannelPrices &&
              variation.productVariationChannelPrices.length > 0
            ) {
              variation.productVariationChannelPrices =
                variation.productVariationChannelPrices.map((channelPrice) => {
                  if (channelPrice.channelId === onlineOrderChannelId) {
                    return { ...channelPrice, isActive: false };
                  }
                  return channelPrice;
                });
            }
            return variation;
          }
        );
      }

      const payload = sanitizeProductForUpdate(updatedProduct);

      await createUpdateProduct(payload);
    }
  }
}

main();
