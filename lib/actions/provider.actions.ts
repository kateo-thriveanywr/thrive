"use server";
import { FilterQuery, SortOrder } from "mongoose";
import { revalidatePath } from "next/cache";

import { connectToDB } from "../mongoose";
import Provider from "../models/provider.model";
import { fetchUser } from "./user.actions";

export const fetchProvider = async (providerId: string) => {
  console.log('provider actions - fetchProvider');
  try {
    const provider = await Provider.findOne({ _id: providerId });
    if (provider) return JSON.parse(JSON.stringify(provider));
  } catch (error) {
    console.error(error);
  }
};

export const fetchProviderByUser = async (userId: string) => {
  console.log('provider actions - fetchProvidersByUser');
  try {
    const provider = await Provider.findOne({ user: userId });
    if (provider) return JSON.parse(JSON.stringify(provider));
  } catch (error) {
    console.log(error);
  }
};

export const fetchProviderByAuthUser = async (userId: string) => {
  console.log('provider actions - fetchProvidersByAuthUser');
  try {
    const user = await fetchUser(userId);
    if (!user) return;
    const provider = await Provider.findOne({ user: user._id });
    if (provider) return JSON.parse(JSON.stringify(provider));
  } catch (error) {
    console.log(error);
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
  console.log('provider actions - fetchProviders');
  if (!searchString) {
    return { providers: [], isNext: false };
  }
  try {
    connectToDB();
    const skipAmount = (pageNumber - 1) * pageSize;

    // Create a case-insensitive regular expression for the provided search string.
    const regex = new RegExp(searchString, "i");

    // Create an initial query object to filter.
    const query: FilterQuery<typeof Provider> = { approved: true };

    // If the search string is not empty, add the $or operator to match data in variety of fields.
    if (searchString.trim() !== "") {
      query.$or = [
        { providerName: { $regex: regex } },
        { keywords: { $regex: regex } },
        { about: { $regex: regex } },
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
    console.error("Error fetching providers:", error);
    throw error;
  }
}

export async function fetchProvidersNeedingApproval({
  pageNumber = 1,
  pageSize = 20,
  sortBy = "desc",
}: {
  pageNumber?: number;
  pageSize?: number;
  sortBy?: SortOrder;
}) {
  console.log('provider actions - fetchProvidersNeedingApproval');

  try {
    connectToDB();
    const skipAmount = (pageNumber - 1) * pageSize;

    // Create an initial query object to filter.
    const query: FilterQuery<typeof Provider> = { approved: false };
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
    console.error("Error fetching providers awaiting approval:", error);
    throw error;
  }
}

export const createProvider = async (fieldsToUpdate: any): Promise<any> => {
  console.log('provider actions - createProvider');
  try {
    connectToDB();
    const provider = await Provider.create({
      ...fieldsToUpdate,
      active: false,
    });
    return JSON.parse(JSON.stringify(provider));
  } catch (error) {
    console.error("Error creating provider:", error);
    throw error;
  }
};

export const updateProvider = async (
  id: string,
  fieldsToUpdate: any
): Promise<any> => {
  console.log('provider actions - updateProvider');
  try {
    connectToDB();
    const provider = await Provider.findOneAndUpdate(
      { _id: id },
      { ...fieldsToUpdate }
    );
    return JSON.parse(JSON.stringify(provider));
  } catch (error) {
    console.error("Error updating provider:", error);
    throw error;
  }
};
