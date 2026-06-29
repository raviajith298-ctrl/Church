$headerReplacement = @"
    <!-- Header / Sticky Navbar -->
    <header class="header">
        <div class="container header-container">
            <a href="index.html" class="logo" style="display: flex; align-items: center; gap: 10px;">
                <img src="assets/logo.jpeg" alt="Logo Icon" style="height: 45px; width: auto; object-fit: contain;">
                <img src="assets/logo text.jpeg" alt="CITY HARVEST CHURCH" style="height: 35px; width: auto; object-fit: contain;">
            </a>

            <nav class="navbar" style="margin-left: auto;">
                <ul class="nav-menu">
                    <li><a href="index.html">Home</a></li>
                    <li><a href="about.html">About</a></li>
                    <li><a href="ministries.html">Ministries</a></li>
                    <li><a href="sermons.html">Sermons</a></li>
                    <li><a href="events.html">Events</a></li>
                    <li><a href="gallery.html">Gallery</a></li>
                    <li><a href="contact.html">Contact</a></li>
                </ul>
            </nav>

            <div class="header-actions">
                <button class="mobile-menu-btn" id="mobileMenuBtn">
                    <i class='bx bx-menu'></i>
                </button>
            </div>
        </div>
    </header>
"@

$footerReplacement = @"
    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-top">
                <div class="footer-widget brand-widget">
                    <a href="index.html" class="logo" style="display: flex; align-items: center; gap: 10px; margin-bottom: 20px;">
                        <img src="assets/logo.jpeg" alt="Logo Icon" style="height: 45px; width: auto; object-fit: contain;">
                        <img src="assets/logo text.jpeg" alt="CITY HARVEST CHURCH" style="height: 35px; width: auto; object-fit: contain;">
                    </a>
                    <p>A community of believers dedicated to sharing the gospel, nurturing spiritual growth, and serving our city with compassion and truth.</p>
                    <div class="social-icons">
                        <a href="#"><i class='bx bxl-facebook'></i></a>
                        <a href="#"><i class='bx bxl-twitter'></i></a>
                        <a href="#"><i class='bx bxl-instagram'></i></a>
                        <a href="#"><i class='bx bxl-youtube'></i></a>
                    </div>
                </div>

                <div class="footer-widget links-widget">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="ministries.html">Ministries</a></li>
                        <li><a href="sermons.html">Sermons</a></li>
                        <li><a href="events.html">Events</a></li>
                        <li><a href="gallery.html">Gallery</a></li>
                    </ul>
                </div>

                <div class="footer-widget time-widget">
                    <h3>Service Times</h3>
                    <ul>
                        <li><strong>Friday:</strong> 06:30 PM (Prayer)</li>
                        <li><strong>Sunday:</strong> 08:00 AM & 10:30 AM</li>
                        <li><strong>Wednesday:</strong> 07:00 PM (Bible Study)</li>
                    </ul>
                </div>

                <div class="footer-widget contact-widget">
                    <h3>Contact Us</h3>
                    <ul>
                        <li><i class='bx bx-map'></i> Gowripuram bus stop, kurumbapatti zoological park ,salem</li>
                        <li><i class='bx bx-phone'></i> +91 98431 27772</li>
                        <li><i class='bx bx-phone'></i> +91 98439 27772</li>
                    </ul>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <div class="container text-center">
                <p>&copy; 2024 CITY HARVEST CHURCH. All rights reserved.</p>
            </div>
        </div>
    </footer>
"@

$files = Get-ChildItem -Path "." -Filter "*.html" | Where-Object { $_.Name -ne "login.html" }

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw

    # Replace header block
    $content = $content -replace '(?s)<!-- Header / Sticky Navbar -->.*?</header>', $headerReplacement

    # Replace footer block, some files have <!-- Footer --> and some have it without comment
    $content = $content -replace '(?s)<!-- Footer -->.*?</footer>', $footerReplacement
    
    # If the file didn't have <!-- Footer -->, we can try to replace just <footer>...</footer>
    if ($content -notmatch '<!-- Footer -->') {
        $content = $content -replace '(?s)<footer class="footer">.*?</footer>', $footerReplacement
    }

    Set-Content -Path $file.FullName -Value $content -NoNewline
}
