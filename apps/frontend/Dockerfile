FROM oven/bun:1

WORKDIR /app

COPY package.json bun.lock* ./
RUN bun install

COPY . .

ENV VITE_API_URL=http://backend:8000

CMD ["bun", "run", "dev", "--host", "0.0.0.0"]
