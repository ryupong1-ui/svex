document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("shippingCalculator");

    if (!form) return;

    const postcode = document.getElementById("postcode");

    postcode.addEventListener("input", () => {
        postcode.value = postcode.value.replace(/\D/g, "").slice(0, 5);
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const data = {
            postcode: postcode.value.trim(),
            province: document.getElementById("province").value.trim(),
            district: document.getElementById("district").value.trim(),
            subdistrict: document.getElementById("subdistrict").value.trim(),
            weight: Number(document.getElementById("weight").value),
            type: document.getElementById("productType").value,
            length: Number(document.getElementById("length").value),
            width: Number(document.getElementById("width").value),
            height: Number(document.getElementById("height").value)
        };

        if (!/^\d{5}$/.test(data.postcode)) {
            alert("กรุณากรอกรหัสไปรษณีย์ 5 หลัก");
            return;
        }

        if (!data.province || !data.district || !data.subdistrict) {
            alert("กรุณากรอกจังหวัด เขต/อำเภอ และแขวง/ตำบล");
            return;
        }

        if (!Number.isFinite(data.weight) || data.weight <= 0 || data.weight > 50) {
            alert("กรุณากรอกน้ำหนักมากกว่า 0 และไม่เกิน 50 กก.");
            return;
        }

        const dimensions = [data.length, data.width, data.height];
        const hasAnyDimension = dimensions.some(value => value > 0);
        const hasAllDimensions = dimensions.every(value => value > 0);

        if (hasAnyDimension && !hasAllDimensions) {
            alert("กรุณากรอกขนาดพัสดุให้ครบทั้ง 3 ด้าน");
            return;
        }

        if (dimensions.some(value => !Number.isFinite(value) || value < 0)) {
            alert("ขนาดพัสดุไม่ถูกต้อง");
            return;
        }

        const officialURL =
            "https://www.flashexpress.co.th/fle/check-price/?lang=th";

        alert(
            "ตรวจสอบข้อมูลเรียบร้อยแล้ว\n\n" +
            "ระบบจะเปิดหน้า Flash Express เพื่อให้ตรวจสอบราคาจริง\n" +
            "กรุณากรอกข้อมูลผู้ส่งและผู้รับในระบบทางการอีกครั้ง"
        );

        window.open(officialURL, "_blank", "noopener,noreferrer");
    });
});
