import {
    defaulIcon, visitIcon, homeIcon, jobIcon, parkIcon
} from "./constant.js";

//notun status değerine göre icon belirleme

export function getNoteIcon(status) {
    switch (status) {
        case "visit":
            return visitIcon;
        case "home":
            return homeIcon;
        case "job":
            return jobIcon;
        case "park":
            return parkIcon;
        default:
            return defaulIcon;

    }
}
//tarih formatı
export const formatDate = (date) => {
    return new Date(date).toLocaleDateString("tr", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    })

}
//status değerlerine göre ekrana basılacak metini belirle
export const getStatus = (status) => {
    switch (status) {
        case "visit":
            return "Ziyaret";

        case "park":
            return "Park Yeri";

        case "home":
            return "Ev";

        case "job":
            return "İş";

        default:
            "Tanımsız";


    }
}
//ikinci yol
/* 
export const statusObj={
    visit:"Ziyaret",
    park:"park yeri",
    job:"iş",
    home:"ev",
};

*/