export const SearchFilter = () => `
<!-- Search & Filter Section -->
<section class="py-5 bg-white">
    <div class="container text-center">
        <h2 class="mb-4">Explore our courses catalogue</h2>
        <div class="row justify-content-center">
            <div class="col-md-6">
                <div class="input-group mb-4 shadow-sm rounded-pill overflow-hidden bg-white">
                    <input type="text" class="form-control border-0 py-3 px-4" placeholder="Search course catalog">
                    <button class="btn btn-link text-secondary" type="button"><i class="bi bi-search"></i></button>
                </div>
            </div>
        </div>
        <div class="d-flex flex-wrap justify-content-center gap-2 mb-5">
            <button class="btn btn-pill-success">Recent Courses</button>
            <button class="btn btn-pill-outline">Featured category</button>
            <button class="btn btn-pill-outline">Recent Courses</button>
        </div>
        <div class="d-flex justify-content-between align-items-center border-bottom pb-3">
            <h3 class="fw-bold mb-0">Recent Courses</h3>
            <p class="mb-0 text-muted fst-italic me-auto ms-4 d-none d-md-block"
                style="max-width: 500px; text-align: left; font-size: 0.9rem;">
                Stay ahead of the curve with our latest course offerings. From advanced formulation techniques to
                clinical dermatology insights, we provide everything you need to succeed in the beauty industry.
            </p>
            <button class="btn btn-outline-dark rounded-pill px-4">View all courses</button>
        </div>
    </div>
</section>
`;
