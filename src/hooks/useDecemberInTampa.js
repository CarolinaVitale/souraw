import { useEffect, useState } from "react";

const tampaMonth = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", month: "numeric" });
const isDecember = () => tampaMonth.format(Date.now()) === "12";

export default function useDecemberInTampa() {
    const [inDecember, setInDecember] = useState(isDecember);

    useEffect(() => {
        let timer;
        function update() {
            clearTimeout(timer);
            const now = Date.now();
            setInDecember(tampaMonth.format(now) === "12");
            timer = setTimeout(update, 60000 - now % 60000);
        }
        update();
        window.addEventListener("focus", update);
        return () => {
            clearTimeout(timer);
            window.removeEventListener("focus", update);
        };
    }, []);

    return inDecember;
}
