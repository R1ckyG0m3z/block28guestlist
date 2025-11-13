import { API } from "./constants";

export async function APIGuest(id) {
  try {
    const response = await fetch(API + "/guests/" + id);
    const result = await response.json();
    return result.data;
  } catch (err) {
    console.error(err);
    return null;
  }
}

export async function APIGuests() {
  try {
    const response = await fetch(API + "/guests");
    const result = await response.json();
    return result.data;
  } catch (err) {
    console.error(err);
    return [];
  }
}
