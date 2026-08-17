.PHONY: gen build build-js

gen:
	bash scripts/gen.sh

build:
	go build ./...
	go vet ./...

build-js:
	cd packages/connect && npm pack --dry-run
	cd packages/grpc && npm pack --dry-run
