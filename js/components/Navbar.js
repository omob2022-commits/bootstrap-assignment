export const Navbar = () => `
<!-- Top Navbar -->
<nav class="navbar navbar-expand-lg navbar-dark bg-primary-green fixed-top border-bottom py-3">
    <div class="container">
        <a class="navbar-brand fw-bold fs-3" href="#">SoftSkin</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-5">
                <li class="nav-item"><a class="nav-link px-3" href="#">Learn</a></li>
                <li class="nav-item"><a class="nav-link px-3" href="#">Explore</a></li>
                <li class="nav-item"><a class="nav-link px-3" href="#">Contact</a></li>
            </ul>
            <ul class="navbar-nav ms-auto align-items-center">
                <li class="nav-item px-2"><a class="nav-link" href="#"><i class="bi bi-cart"></i> <span
                            class="d-lg-none">Cart</span></a></li>
                <li class="nav-item px-2"><a class="nav-link fw-medium" href="#"><i class="bi bi-globe"></i> EN</a>
                </li>
                <li class="nav-item dropdown px-2">
                    <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                        Logged in as Samer
                    </a>
                    <ul class="dropdown-menu">
                        <li><a class="dropdown-item" href="#">Profile</a></li>
                        <li><a class="dropdown-item" href="#">Settings</a></li>
                        <li>
                            <hr class="dropdown-divider">
                        </li>
                        <li><a class="dropdown-item" href="#">Logout</a></li>
                    </ul>
                </li>
            </ul>
        </div>
    </div>
</nav>
`;
