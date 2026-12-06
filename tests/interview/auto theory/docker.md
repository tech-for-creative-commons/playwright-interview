`How do you run Playwright inside Docker?`

I prefer using the official Playwright Docker image with a version matching the Playwright package used by the project.

This helps keep browser binaries and system dependencies consistent between CI runs.

One common issue is version mismatch.

For example, the project may use one Playwright version while the Docker image contains another.

So I prefer pinning compatible versions.