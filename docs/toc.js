// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded "><a href="preface.html"><strong aria-hidden="true">1.</strong> 이 가이드를 읽는 법</a></li><li class="chapter-item expanded "><a href="ch01-source-boundary.html"><strong aria-hidden="true">2.</strong> 1장: 자료의 성격과 읽기 경계</a></li><li class="chapter-item expanded "><a href="ch02-architecture.html"><strong aria-hidden="true">3.</strong> 2장: 전체 아키텍처</a></li><li class="chapter-item expanded "><a href="ch03-query-engine.html"><strong aria-hidden="true">4.</strong> 3장: Query Engine과 실행 루프</a></li><li class="chapter-item expanded "><a href="ch04-tools-permissions.html"><strong aria-hidden="true">5.</strong> 4장: 도구와 권한</a></li><li class="chapter-item expanded "><a href="ch05-commands-input.html"><strong aria-hidden="true">6.</strong> 5장: 명령과 사용자 입력</a></li><li class="chapter-item expanded "><a href="ch06-extensibility.html"><strong aria-hidden="true">7.</strong> 6장: Skill, Plugin과 MCP</a></li><li class="chapter-item expanded "><a href="ch07-agent-coordination.html"><strong aria-hidden="true">8.</strong> 7장: Task, Agent와 Coordinator</a></li><li class="chapter-item expanded "><a href="ch08-bridge-remote-ui.html"><strong aria-hidden="true">9.</strong> 8장: Bridge, Remote와 UI</a></li><li class="chapter-item expanded "><a href="ch09-study-paths.html"><strong aria-hidden="true">10.</strong> 9장: 소스 학습 경로</a></li><li class="chapter-item expanded "><a href="attribution.html"><strong aria-hidden="true">11.</strong> 출처와 고지</a></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split("#")[0].split("?")[0];
        if (current_page.endsWith("/")) {
            current_page += "index.html";
        }
        var links = Array.prototype.slice.call(this.querySelectorAll("a"));
        var l = links.length;
        for (var i = 0; i < l; ++i) {
            var link = links[i];
            var href = link.getAttribute("href");
            if (href && !href.startsWith("#") && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The "index" page is supposed to alias the first chapter in the book.
            if (link.href === current_page || (i === 0 && path_to_root === "" && current_page.endsWith("/index.html"))) {
                link.classList.add("active");
                var parent = link.parentElement;
                if (parent && parent.classList.contains("chapter-item")) {
                    parent.classList.add("expanded");
                }
                while (parent) {
                    if (parent.tagName === "LI" && parent.previousElementSibling) {
                        if (parent.previousElementSibling.classList.contains("chapter-item")) {
                            parent.previousElementSibling.classList.add("expanded");
                        }
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                sessionStorage.setItem('sidebar-scroll', this.scrollTop);
            }
        }, { passive: true });
        var sidebarScrollTop = sessionStorage.getItem('sidebar-scroll');
        sessionStorage.removeItem('sidebar-scroll');
        if (sidebarScrollTop) {
            // preserve sidebar scroll position when navigating via links within sidebar
            this.scrollTop = sidebarScrollTop;
        } else {
            // scroll sidebar to current active section when navigating via "next/previous chapter" buttons
            var activeSection = document.querySelector('#sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        var sidebarAnchorToggles = document.querySelectorAll('#sidebar a.toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(function (el) {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define("mdbook-sidebar-scrollbox", MDBookSidebarScrollbox);
