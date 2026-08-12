/* =====================================
   PAGE NAVIGATION
===================================== */

function showPage(pageId, clickedButton = null) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {

        page.classList.remove("active-page");

    });


    const selectedPage =
        document.getElementById(pageId);


    if (selectedPage) {

        selectedPage.classList.add("active-page");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    const navItems =
        document.querySelectorAll(".nav-item");


    navItems.forEach(item => {

        item.classList.remove("active");

    });


    if (clickedButton) {

        clickedButton.classList.add("active");

    }


    if (pageId === "new-query") {

        navItems.forEach(item => {

            if (item.textContent.includes("Raise Query")) {

                item.classList.add("active");

            }

        });

    }


    if (pageId === "queries") {

        navItems.forEach(item => {

            if (item.textContent.includes("Query Status")) {

                item.classList.add("active");

            }

        });

    }


    if (pageId === "suppliers") {

        navItems.forEach(item => {

            if (item.textContent.includes("Suppliers")) {

                item.classList.add("active");

            }

        });

    }

}



/* =====================================
   OPEN NEW QUERY
===================================== */

function openNewQuery() {

    showPage("new-query");

}



/* =====================================
   SEARCH SUPPLIERS
===================================== */

function searchSuppliers() {

    const searchValue =
        document
            .getElementById("searchSupplier")
            .value
            .toLowerCase()
            .trim();


    const rows =
        document.querySelectorAll(
            "#supplierTable tr"
        );


    rows.forEach(row => {

        const supplier =
            row.cells[0]
                .textContent
                .toLowerCase();


        if (supplier.includes(searchValue)) {

            row.style.display = "";

        } else {

            row.style.display = "none";

        }

    });

}



/* =====================================
   FILTER SUPPLIERS
===================================== */

function filterSuppliers() {

    const filter =
        document.getElementById("statusFilter").value;


    const rows =
        document.querySelectorAll(
            "#supplierTable tr"
        );


    rows.forEach(row => {

        const status =
            row.dataset.status;


        if (
            filter === "all" ||
            filter === status
        ) {

            row.style.display = "";

        } else {

            row.style.display = "none";

        }

    });

}



/* =====================================
   SUBMIT QUERY
===================================== */

function submitQuery() {

    const supplier =
        document.getElementById("supplier").value;

    const queryType =
        document.getElementById("queryType").value;

    const product =
        document.getElementById("product").value.trim();

    const question =
        document.getElementById("question").value.trim();


    if (
        supplier === "" ||
        queryType === "" ||
        product === "" ||
        question === ""
    ) {

        alert(
            "Please complete all required fields before submitting."
        );

        return;

    }


    const button =
        document.querySelector(
            "#new-query .primary-btn"
        );


    button.disabled = true;

    button.textContent = "Submitting...";


    setTimeout(() => {

        button.disabled = false;

        button.innerHTML =
            "Submit Query →";


        showToast();


        setTimeout(() => {

            showPage("queries");

        }, 900);


    }, 700);

}



/* =====================================
   SUCCESS TOAST
===================================== */

function showToast() {

    const toast =
        document.getElementById("toast");


    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove("show");

    }, 3500);

}



/* =====================================
   KEYBOARD ACCESSIBILITY
===================================== */

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {

            const toast =
                document.getElementById("toast");


            toast.classList.remove("show");

        }

    }
);