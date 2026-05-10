# weather-shift-tracker

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](https://opensource.org/licenses/MIT) [![Build](https://img.shields.io/badge/build-passing-brightgreen.svg)](#) [![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](#) [![Framework](https://img.shields.io/badge/framework-Next.js-black.svg)](https://nextjs.org/)

## Overview

This application provides a tracker dashboard for monitoring weather shifts over time, with emphasis on changes in temperature patterns associated with seasonal transitions. The system aggregates forecast inputs and presents them in a structured view to support early awareness ahead of colder conditions and subsequent Arctic-air impacts referenced in the project prompt.

## Installation

To run this application locally, install dependencies and start the development server with the following commands:

```bash
npm install
npm run dev
```

## Configuration

The following environment variables are supported:

- `NEXT_PUBLIC_WEATHER_API_BASE_URL` — Base URL for the upstream weather data provider API.
- `NEXT_PUBLIC_WEATHER_API_KEY` — API key used to authenticate requests to the weather data provider.
- `WEATHER_TRACKER_TIMEZONE` — IANA timezone identifier used for aligning forecast windows (for example, `Europe/London`).
- `WEATHER_TRACKER_LOCATIONS` — Comma-separated location identifiers to track (for example, `london,manchester`).
- `WEATHER_TRACKER_REFRESH_CRON` — Cron expression controlling forecast refresh cadence (for example, `*/30 * * * *`).
- `NEXT_PUBLIC_ENABLE_MOCK_DATA` — Enables mock forecast data for development and testing (`true` or `false`).
- `LOG_LEVEL` — Logging verbosity for server-side components (for example, `info`, `warn`, `error`).

## Contributing

Contributors should open issues to report defects, request enhancements, or propose changes to the tracking logic and dashboard behavior. Feature work is expected to be submitted as pull requests against the repository, with clear descriptions of scope, expected outcomes, and any relevant configuration impacts.

## License

This project is released under the MIT License. See LICENSE for details.