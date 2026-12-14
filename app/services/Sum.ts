import { PharmacyApi } from "@/libs/axios";

export async function getTotalUseraccoringToType() {
  return PharmacyApi.get("/auth/user/total")
    .then((res) => {
         return res.data;
    })
    .catch((error) => {
      console.log("error", error);
    });
}
