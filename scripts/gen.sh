#!/bin/bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PROTO_DIR="$ROOT_DIR/proto"
GO_OUT_DIR="$ROOT_DIR"
CONNECT_OUT_DIR="$ROOT_DIR/packages/connect/src"
GRPC_OUT_DIR="$ROOT_DIR/packages/grpc/src"

export PATH="$(go env GOPATH)/bin:$PATH"

protoc -I "$PROTO_DIR" \
  --go_out="$GO_OUT_DIR" --go_opt=paths=source_relative \
  --go-grpc_out="$GO_OUT_DIR" --go-grpc_opt=paths=source_relative \
  "$PROTO_DIR/yoresee_doc/v1/yoresee_doc.proto"

protoc -I "$PROTO_DIR" \
  --plugin=protoc-gen-es="$(which protoc-gen-es)" \
  --plugin=protoc-gen-connect-es="$(which protoc-gen-connect-es)" \
  --es_out="$CONNECT_OUT_DIR" --es_opt=target=js,import_extension=.js \
  --connect-es_out="$CONNECT_OUT_DIR" --connect-es_opt=target=js,import_extension=.js \
  "$PROTO_DIR/yoresee_doc/v1/yoresee_doc.proto"

grpc_tools_node_protoc -I "$PROTO_DIR" \
  --plugin=protoc-gen-grpc="$(which grpc_tools_node_protoc_plugin)" \
  --grpc_out=grpc_js:"$GRPC_OUT_DIR" \
  --js_out=import_style=commonjs,binary:"$GRPC_OUT_DIR" \
  "$PROTO_DIR/yoresee_doc/v1/yoresee_doc.proto"

echo "generated: yoresee_doc/v1/, packages/connect/src/, packages/grpc/src/"
