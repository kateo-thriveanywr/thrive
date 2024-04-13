"use server";
import { FilterQuery, SortOrder } from "mongoose";
import { revalidatePath } from "next/cache";

import { connectToDB } from "../mongoose";
import Provider from "../models/provider.model";

export const fetchProvider = async (providerId: string) => {
  try {
    const provider = await Provider.findOne({ _id: providerId });
    if (provider) return provider;
  } catch (error) {
    console.error(error);
  }
};

export async function fetchProviders({
  searchString = "",
  pageNumber = 1,
  pageSize = 20,
  sortBy = "desc",
}: {
  searchString?: string;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: SortOrder;
}) {
  if (!searchString) {
    return { providers: [], isNext: false };
  }
  try {
    connectToDB();
    const skipAmount = (pageNumber - 1) * pageSize;

    // Create a case-insensitive regular expression for the provided search string.
    const regex = new RegExp(searchString, "i");

    // Create an initial query object to filter.
    const query: FilterQuery<typeof Provider> = {};

    // If the search string is not empty, add the $or operator to match either username or name fields.
    if (searchString.trim() !== "") {
      query.$or = [
        { providerName: { $regex: regex } },
        { keywords: { $regex: regex } },
        { amenities: { $regex: regex } },
        { conditions: { $regex: regex } },
      ];
    }

    const sortOptions = { createdAt: sortBy };

    const providerQuery = Provider.find(query)
      .sort(sortOptions)
      .skip(skipAmount)
      .limit(pageSize);
    // Count the total number of providers that match the search criteria (without pagination).
    const totalProvidersCount = await Provider.countDocuments(query);
    const providers = await providerQuery.exec();

    // Check if there are more providers beyond the current page.
    const isNext = totalProvidersCount > skipAmount + providers.length;

    return { providers, isNext };
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
}
