document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("shippingCalculator");
    const postcode = document.getElementById("postcode");

    if (!form || !postcode) return;

    postcode.addEventListener("input", () => {
        postcode.value = postcode.value
            .replace(/\D/g, "")
            .slice(0, 5);
    });

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        const requiredFields = [
            "province",
            "district",
            "subdistrict"
        ];

        for (const id of requiredFields) {
            if (!document.getElementById(id).value.trim()) {
                alert("กรุณากรอกข้อมูลที่อยู่ปลายทางให้ครบ");
                return;
            }
        }

        if (!/^\d{5}$/.test(postcode.value)) {
            alert("กรุณากรอกรหัสไปรษณีย์ 5 หลัก");
            postcode.focus();
            return;
        }

        const weight = Number(
            document.getElementById("weight").value
        );

        if (!Number.isFinite(weight) || weight <= 0 || weight > 50) {
            alert("กรุณากรอกน้ำหนักมากกว่า 0 และไม่เกิน 50 กิโลกรัม");
            return;
        }

        const dimensions = [
            "length",
            "width",
            "height"
        ].map(id => Number(document.getElementById(id).value || 0));

        const hasSomeDimension = dimensions.some(value => value > 0);
        const hasAllDimensions = dimensions.every(value => value > 0);

        if (hasSomeDimension && !hasAllDimensions) {
            alert("กรุณากรอกขนาดพัสดุให้ครบทั้ง 3 ด้าน");
            return;
        }

        if (dimensions.some(value => !Number.isFinite(value) || value < 0)) {
            alert("ขนาดพัสดุไม่ถูกต้อง");
            return;
        }

        const officialURL =
            "https://www.flashexpress.co.th/";

        alert(
            "ตรวจสอบข้อมูลเรียบร้อยแล้ว\n\n" +
            "ระบบจะเปิดเว็บไซต์ Flash Express\n" +
            "เพื่อดำเนินการตรวจสอบราคาผ่านระบบทางการ"
        );

        window.open(
            officialURL,
            "_blank",
            "noopener,noreferrer"
        );

    });

});
