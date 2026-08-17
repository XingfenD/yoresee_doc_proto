// GENERATED CODE -- DO NOT EDIT!

'use strict';
var grpc = require('@grpc/grpc-js');
var yoresee_doc_v1_yoresee_doc_pb = require('../../yoresee_doc/v1/yoresee_doc_pb.js');

function serialize_yoresee_doc_v1_AuthLoginRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.AuthLoginRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.AuthLoginRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_AuthLoginRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.AuthLoginRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_AuthLoginResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.AuthLoginResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.AuthLoginResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_AuthLoginResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.AuthLoginResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_AuthRegisterRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.AuthRegisterRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.AuthRegisterRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_AuthRegisterRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.AuthRegisterRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_AuthRegisterResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.AuthRegisterResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.AuthRegisterResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_AuthRegisterResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.AuthRegisterResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_CreateDocumentCommentRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.CreateDocumentCommentRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.CreateDocumentCommentRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_CreateDocumentCommentRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.CreateDocumentCommentRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_CreateDocumentCommentResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.CreateDocumentCommentResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.CreateDocumentCommentResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_CreateDocumentCommentResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.CreateDocumentCommentResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_CreateDocumentRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.CreateDocumentRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.CreateDocumentRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_CreateDocumentRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.CreateDocumentRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_CreateDocumentResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.CreateDocumentResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.CreateDocumentResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_CreateDocumentResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.CreateDocumentResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_CreateInvitationRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.CreateInvitationRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.CreateInvitationRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_CreateInvitationRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.CreateInvitationRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_CreateInvitationResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.CreateInvitationResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.CreateInvitationResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_CreateInvitationResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.CreateInvitationResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_CreateKnowledgeBaseRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.CreateKnowledgeBaseRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.CreateKnowledgeBaseRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_CreateKnowledgeBaseRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.CreateKnowledgeBaseRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_CreateKnowledgeBaseResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.CreateKnowledgeBaseResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.CreateKnowledgeBaseResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_CreateKnowledgeBaseResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.CreateKnowledgeBaseResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_CreateNotificationRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.CreateNotificationRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.CreateNotificationRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_CreateNotificationRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.CreateNotificationRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_CreateNotificationResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.CreateNotificationResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.CreateNotificationResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_CreateNotificationResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.CreateNotificationResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_CreateOrgNodeRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.CreateOrgNodeRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.CreateOrgNodeRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_CreateOrgNodeRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.CreateOrgNodeRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_CreateOrgNodeResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.CreateOrgNodeResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.CreateOrgNodeResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_CreateOrgNodeResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.CreateOrgNodeResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_CreateTemplateRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.CreateTemplateRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.CreateTemplateRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_CreateTemplateRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.CreateTemplateRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_CreateTemplateResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.CreateTemplateResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.CreateTemplateResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_CreateTemplateResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.CreateTemplateResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_CreateUserGroupRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.CreateUserGroupRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.CreateUserGroupRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_CreateUserGroupRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.CreateUserGroupRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_CreateUserGroupResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.CreateUserGroupResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.CreateUserGroupResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_CreateUserGroupResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.CreateUserGroupResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_DeleteDocumentAttachmentRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.DeleteDocumentAttachmentRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.DeleteDocumentAttachmentRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_DeleteDocumentAttachmentRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.DeleteDocumentAttachmentRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_DeleteDocumentAttachmentResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.DeleteDocumentAttachmentResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.DeleteDocumentAttachmentResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_DeleteDocumentAttachmentResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.DeleteDocumentAttachmentResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_DeleteDocumentCommentRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.DeleteDocumentCommentRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.DeleteDocumentCommentRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_DeleteDocumentCommentRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.DeleteDocumentCommentRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_DeleteDocumentCommentResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.DeleteDocumentCommentResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.DeleteDocumentCommentResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_DeleteDocumentCommentResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.DeleteDocumentCommentResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_DeleteDocumentRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.DeleteDocumentRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.DeleteDocumentRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_DeleteDocumentRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.DeleteDocumentRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_DeleteDocumentResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.DeleteDocumentResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.DeleteDocumentResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_DeleteDocumentResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.DeleteDocumentResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_DeleteInvitationRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.DeleteInvitationRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.DeleteInvitationRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_DeleteInvitationRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.DeleteInvitationRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_DeleteInvitationResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.DeleteInvitationResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.DeleteInvitationResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_DeleteInvitationResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.DeleteInvitationResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_DeleteOrgNodeRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.DeleteOrgNodeRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.DeleteOrgNodeRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_DeleteOrgNodeRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.DeleteOrgNodeRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_DeleteOrgNodeResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.DeleteOrgNodeResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.DeleteOrgNodeResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_DeleteOrgNodeResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.DeleteOrgNodeResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_DeleteUserGroupRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.DeleteUserGroupRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.DeleteUserGroupRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_DeleteUserGroupRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.DeleteUserGroupRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_DeleteUserGroupResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.DeleteUserGroupResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.DeleteUserGroupResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_DeleteUserGroupResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.DeleteUserGroupResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_GetDocumentContentRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.GetDocumentContentRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.GetDocumentContentRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_GetDocumentContentRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.GetDocumentContentRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_GetDocumentContentResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.GetDocumentContentResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.GetDocumentContentResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_GetDocumentContentResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.GetDocumentContentResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_GetDocumentSettingsRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.GetDocumentSettingsRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.GetDocumentSettingsRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_GetDocumentSettingsRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.GetDocumentSettingsRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_GetDocumentSettingsResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.GetDocumentSettingsResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.GetDocumentSettingsResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_GetDocumentSettingsResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.GetDocumentSettingsResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_GetDocumentVersionContentRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.GetDocumentVersionContentRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.GetDocumentVersionContentRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_GetDocumentVersionContentRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.GetDocumentVersionContentRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_GetDocumentVersionContentResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.GetDocumentVersionContentResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.GetDocumentVersionContentResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_GetDocumentVersionContentResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.GetDocumentVersionContentResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_GetDocumentYjsSnapshotRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.GetDocumentYjsSnapshotRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.GetDocumentYjsSnapshotRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_GetDocumentYjsSnapshotRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.GetDocumentYjsSnapshotRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_GetDocumentYjsSnapshotResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.GetDocumentYjsSnapshotResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.GetDocumentYjsSnapshotResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_GetDocumentYjsSnapshotResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.GetDocumentYjsSnapshotResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_GetKnowledgeBaseRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.GetKnowledgeBaseRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.GetKnowledgeBaseRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_GetKnowledgeBaseRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.GetKnowledgeBaseRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_GetKnowledgeBaseResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.GetKnowledgeBaseResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.GetKnowledgeBaseResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_GetKnowledgeBaseResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.GetKnowledgeBaseResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_GetOrgNodeRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.GetOrgNodeRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.GetOrgNodeRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_GetOrgNodeRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.GetOrgNodeRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_GetOrgNodeResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.GetOrgNodeResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.GetOrgNodeResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_GetOrgNodeResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.GetOrgNodeResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_GetOwnDocumentsRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.GetOwnDocumentsRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.GetOwnDocumentsRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_GetOwnDocumentsRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.GetOwnDocumentsRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_GetOwnDocumentsResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.GetOwnDocumentsResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.GetOwnDocumentsResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_GetOwnDocumentsResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.GetOwnDocumentsResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_GetSettingsRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.GetSettingsRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.GetSettingsRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_GetSettingsRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.GetSettingsRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_GetSettingsResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.GetSettingsResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.GetSettingsResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_GetSettingsResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.GetSettingsResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_GetTemplateRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.GetTemplateRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.GetTemplateRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_GetTemplateRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.GetTemplateRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_GetTemplateResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.GetTemplateResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.GetTemplateResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_GetTemplateResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.GetTemplateResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_GetUserGroupRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.GetUserGroupRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.GetUserGroupRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_GetUserGroupRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.GetUserGroupRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_GetUserGroupResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.GetUserGroupResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.GetUserGroupResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_GetUserGroupResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.GetUserGroupResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_HealthRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.HealthRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.HealthRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_HealthRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.HealthRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_HealthResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.HealthResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.HealthResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_HealthResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.HealthResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListDocumentAttachmentsRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListDocumentAttachmentsRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListDocumentAttachmentsRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListDocumentAttachmentsRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListDocumentAttachmentsRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListDocumentAttachmentsResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListDocumentAttachmentsResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListDocumentAttachmentsResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListDocumentAttachmentsResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListDocumentAttachmentsResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListDocumentCommentsRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListDocumentCommentsRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListDocumentCommentsRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListDocumentCommentsRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListDocumentCommentsRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListDocumentCommentsResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListDocumentCommentsResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListDocumentCommentsResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListDocumentCommentsResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListDocumentCommentsResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListDocumentVersionsRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListDocumentVersionsRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListDocumentVersionsRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListDocumentVersionsRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListDocumentVersionsRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListDocumentVersionsResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListDocumentVersionsResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListDocumentVersionsResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListDocumentVersionsResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListDocumentVersionsResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListDocumentsRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListDocumentsRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListDocumentsRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListDocumentsRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListDocumentsRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListDocumentsResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListDocumentsResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListDocumentsResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListDocumentsResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListDocumentsResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListInvitationRecordsRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListInvitationRecordsRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListInvitationRecordsRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListInvitationRecordsRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListInvitationRecordsRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListInvitationRecordsResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListInvitationRecordsResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListInvitationRecordsResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListInvitationRecordsResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListInvitationRecordsResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListInvitationsRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListInvitationsRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListInvitationsRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListInvitationsRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListInvitationsRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListInvitationsResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListInvitationsResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListInvitationsResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListInvitationsResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListInvitationsResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListKnowledgeBasesRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListKnowledgeBasesRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListKnowledgeBasesRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListKnowledgeBasesRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListKnowledgeBasesRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListKnowledgeBasesResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListKnowledgeBasesResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListKnowledgeBasesResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListKnowledgeBasesResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListKnowledgeBasesResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListNotificationsRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListNotificationsRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListNotificationsRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListNotificationsRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListNotificationsRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListNotificationsResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListNotificationsResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListNotificationsResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListNotificationsResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListNotificationsResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListOrgNodeMembersRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListOrgNodeMembersRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListOrgNodeMembersRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListOrgNodeMembersRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListOrgNodeMembersRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListOrgNodeMembersResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListOrgNodeMembersResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListOrgNodeMembersResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListOrgNodeMembersResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListOrgNodeMembersResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListOrgNodesRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListOrgNodesRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListOrgNodesRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListOrgNodesRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListOrgNodesRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListOrgNodesResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListOrgNodesResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListOrgNodesResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListOrgNodesResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListOrgNodesResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListRecentDocumentsRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListRecentDocumentsRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListRecentDocumentsRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListRecentDocumentsRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListRecentDocumentsRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListRecentDocumentsResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListRecentDocumentsResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListRecentDocumentsResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListRecentDocumentsResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListRecentDocumentsResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListRecentKnowledgeBasesRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListRecentKnowledgeBasesRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListRecentKnowledgeBasesRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListRecentKnowledgeBasesRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListRecentKnowledgeBasesRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListRecentKnowledgeBasesResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListRecentKnowledgeBasesResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListRecentKnowledgeBasesResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListRecentKnowledgeBasesResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListRecentKnowledgeBasesResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListRecentTemplatesRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListRecentTemplatesRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListRecentTemplatesRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListRecentTemplatesRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListRecentTemplatesRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListRecentTemplatesResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListRecentTemplatesResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListRecentTemplatesResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListRecentTemplatesResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListRecentTemplatesResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListTemplatesRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListTemplatesRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListTemplatesRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListTemplatesRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListTemplatesRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListTemplatesResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListTemplatesResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListTemplatesResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListTemplatesResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListTemplatesResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListUserGroupMembersRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListUserGroupMembersRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListUserGroupMembersRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListUserGroupMembersRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListUserGroupMembersRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListUserGroupMembersResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListUserGroupMembersResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListUserGroupMembersResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListUserGroupMembersResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListUserGroupMembersResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListUserGroupsRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListUserGroupsRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListUserGroupsRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListUserGroupsRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListUserGroupsRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListUserGroupsResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListUserGroupsResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListUserGroupsResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListUserGroupsResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListUserGroupsResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListUsersRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListUsersRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListUsersRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListUsersRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListUsersRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_ListUsersResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.ListUsersResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.ListUsersResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_ListUsersResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.ListUsersResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_MarkAllNotificationsReadRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.MarkAllNotificationsReadRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.MarkAllNotificationsReadRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_MarkAllNotificationsReadRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.MarkAllNotificationsReadRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_MarkAllNotificationsReadResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.MarkAllNotificationsReadResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.MarkAllNotificationsReadResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_MarkAllNotificationsReadResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.MarkAllNotificationsReadResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_MarkNotificationsReadRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.MarkNotificationsReadRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.MarkNotificationsReadRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_MarkNotificationsReadRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.MarkNotificationsReadRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_MarkNotificationsReadResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.MarkNotificationsReadResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.MarkNotificationsReadResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_MarkNotificationsReadResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.MarkNotificationsReadResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_MoveOrgNodeRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.MoveOrgNodeRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.MoveOrgNodeRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_MoveOrgNodeRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.MoveOrgNodeRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_MoveOrgNodeResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.MoveOrgNodeResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.MoveOrgNodeResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_MoveOrgNodeResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.MoveOrgNodeResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_QuerySideBarDisplayRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.QuerySideBarDisplayRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.QuerySideBarDisplayRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_QuerySideBarDisplayRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.QuerySideBarDisplayRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_QuerySideBarDisplayResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.QuerySideBarDisplayResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.QuerySideBarDisplayResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_QuerySideBarDisplayResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.QuerySideBarDisplayResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_QueryTopNavDisplayRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.QueryTopNavDisplayRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.QueryTopNavDisplayRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_QueryTopNavDisplayRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.QueryTopNavDisplayRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_QueryTopNavDisplayResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.QueryTopNavDisplayResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.QueryTopNavDisplayResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_QueryTopNavDisplayResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.QueryTopNavDisplayResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_RecordRecentDocumentRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.RecordRecentDocumentRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.RecordRecentDocumentRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_RecordRecentDocumentRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.RecordRecentDocumentRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_RecordRecentDocumentResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.RecordRecentDocumentResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.RecordRecentDocumentResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_RecordRecentDocumentResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.RecordRecentDocumentResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_SaveDocumentYjsSnapshotRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.SaveDocumentYjsSnapshotRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.SaveDocumentYjsSnapshotRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_SaveDocumentYjsSnapshotRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.SaveDocumentYjsSnapshotRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_SaveDocumentYjsSnapshotResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.SaveDocumentYjsSnapshotResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.SaveDocumentYjsSnapshotResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_SaveDocumentYjsSnapshotResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.SaveDocumentYjsSnapshotResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_SystemInfoRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.SystemInfoRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.SystemInfoRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_SystemInfoRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.SystemInfoRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_SystemInfoResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.SystemInfoResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.SystemInfoResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_SystemInfoResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.SystemInfoResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateDocumentCommentRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentCommentRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateDocumentCommentRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateDocumentCommentRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentCommentRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateDocumentCommentResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentCommentResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateDocumentCommentResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateDocumentCommentResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentCommentResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateDocumentMetaRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentMetaRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateDocumentMetaRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateDocumentMetaRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentMetaRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateDocumentMetaResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentMetaResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateDocumentMetaResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateDocumentMetaResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentMetaResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateDocumentRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateDocumentRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateDocumentRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateDocumentResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateDocumentResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateDocumentResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateDocumentSettingsRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentSettingsRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateDocumentSettingsRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateDocumentSettingsRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentSettingsRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateDocumentSettingsResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentSettingsResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateDocumentSettingsResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateDocumentSettingsResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentSettingsResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateInvitationRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateInvitationRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateInvitationRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateInvitationRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateInvitationRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateInvitationResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateInvitationResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateInvitationResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateInvitationResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateInvitationResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateOrgNodeRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateOrgNodeRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateOrgNodeRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateOrgNodeRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateOrgNodeRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateOrgNodeResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateOrgNodeResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateOrgNodeResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateOrgNodeResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateOrgNodeResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateProfileRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateProfileRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateProfileRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateProfileRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateProfileRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateProfileResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateProfileResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateProfileResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateProfileResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateProfileResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateSettingsRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateSettingsRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateSettingsRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateSettingsRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateSettingsRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateSettingsResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateSettingsResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateSettingsResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateSettingsResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateSettingsResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateTemplateSettingsRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateTemplateSettingsRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateTemplateSettingsRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateTemplateSettingsRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateTemplateSettingsRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateTemplateSettingsResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateTemplateSettingsResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateTemplateSettingsResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateTemplateSettingsResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateTemplateSettingsResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateUserGroupRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateUserGroupRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateUserGroupRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateUserGroupRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateUserGroupRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateUserGroupResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateUserGroupResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateUserGroupResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateUserGroupResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateUserGroupResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateUserRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateUserRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateUserRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateUserRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateUserRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UpdateUserResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UpdateUserResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UpdateUserResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UpdateUserResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UpdateUserResponse.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UploadDocumentAttachmentRequest(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UploadDocumentAttachmentRequest)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UploadDocumentAttachmentRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UploadDocumentAttachmentRequest(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UploadDocumentAttachmentRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_yoresee_doc_v1_UploadDocumentAttachmentResponse(arg) {
  if (!(arg instanceof yoresee_doc_v1_yoresee_doc_pb.UploadDocumentAttachmentResponse)) {
    throw new Error('Expected argument of type yoresee_doc.v1.UploadDocumentAttachmentResponse');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_yoresee_doc_v1_UploadDocumentAttachmentResponse(buffer_arg) {
  return yoresee_doc_v1_yoresee_doc_pb.UploadDocumentAttachmentResponse.deserializeBinary(new Uint8Array(buffer_arg));
}


// authService provides authentication APIs.
var AuthServiceService = exports.AuthServiceService = {
  // login authenticates a user and returns a token.
login: {
    path: '/yoresee_doc.v1.AuthService/Login',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.AuthLoginRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.AuthLoginResponse,
    requestSerialize: serialize_yoresee_doc_v1_AuthLoginRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_AuthLoginRequest,
    responseSerialize: serialize_yoresee_doc_v1_AuthLoginResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_AuthLoginResponse,
  },
  // register creates a new user account.
register: {
    path: '/yoresee_doc.v1.AuthService/Register',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.AuthRegisterRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.AuthRegisterResponse,
    requestSerialize: serialize_yoresee_doc_v1_AuthRegisterRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_AuthRegisterRequest,
    responseSerialize: serialize_yoresee_doc_v1_AuthRegisterResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_AuthRegisterResponse,
  },
  // update current user profile.
updateProfile: {
    path: '/yoresee_doc.v1.AuthService/UpdateProfile',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.UpdateProfileRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.UpdateProfileResponse,
    requestSerialize: serialize_yoresee_doc_v1_UpdateProfileRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_UpdateProfileRequest,
    responseSerialize: serialize_yoresee_doc_v1_UpdateProfileResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_UpdateProfileResponse,
  },
  // query side bar visible tabs for scene.
querySideBarDisplay: {
    path: '/yoresee_doc.v1.AuthService/QuerySideBarDisplay',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.QuerySideBarDisplayRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.QuerySideBarDisplayResponse,
    requestSerialize: serialize_yoresee_doc_v1_QuerySideBarDisplayRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_QuerySideBarDisplayRequest,
    responseSerialize: serialize_yoresee_doc_v1_QuerySideBarDisplayResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_QuerySideBarDisplayResponse,
  },
  // query top nav visible menus.
queryTopNavDisplay: {
    path: '/yoresee_doc.v1.AuthService/QueryTopNavDisplay',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.QueryTopNavDisplayRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.QueryTopNavDisplayResponse,
    requestSerialize: serialize_yoresee_doc_v1_QueryTopNavDisplayRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_QueryTopNavDisplayRequest,
    responseSerialize: serialize_yoresee_doc_v1_QueryTopNavDisplayResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_QueryTopNavDisplayResponse,
  },
};

exports.AuthServiceClient = grpc.makeGenericClientConstructor(AuthServiceService, 'AuthService');
// documentService provides document APIs.
var DocumentServiceService = exports.DocumentServiceService = {
  // listDocuments lists documents with filters and pagination.
listDocuments: {
    path: '/yoresee_doc.v1.DocumentService/ListDocuments',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.ListDocumentsRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.ListDocumentsResponse,
    requestSerialize: serialize_yoresee_doc_v1_ListDocumentsRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_ListDocumentsRequest,
    responseSerialize: serialize_yoresee_doc_v1_ListDocumentsResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_ListDocumentsResponse,
  },
  // getDocumentContent fetches a document with its content.
getDocumentContent: {
    path: '/yoresee_doc.v1.DocumentService/GetDocumentContent',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.GetDocumentContentRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.GetDocumentContentResponse,
    requestSerialize: serialize_yoresee_doc_v1_GetDocumentContentRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_GetDocumentContentRequest,
    responseSerialize: serialize_yoresee_doc_v1_GetDocumentContentResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_GetDocumentContentResponse,
  },
  // getDocumentSettings fetches document metadata for settings page.
getDocumentSettings: {
    path: '/yoresee_doc.v1.DocumentService/GetDocumentSettings',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.GetDocumentSettingsRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.GetDocumentSettingsResponse,
    requestSerialize: serialize_yoresee_doc_v1_GetDocumentSettingsRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_GetDocumentSettingsRequest,
    responseSerialize: serialize_yoresee_doc_v1_GetDocumentSettingsResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_GetDocumentSettingsResponse,
  },
  // list recent documents for caller.
listRecentDocuments: {
    path: '/yoresee_doc.v1.DocumentService/ListRecentDocuments',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.ListRecentDocumentsRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.ListRecentDocumentsResponse,
    requestSerialize: serialize_yoresee_doc_v1_ListRecentDocumentsRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_ListRecentDocumentsRequest,
    responseSerialize: serialize_yoresee_doc_v1_ListRecentDocumentsResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_ListRecentDocumentsResponse,
  },
  // record recent document for caller.
recordRecentDocument: {
    path: '/yoresee_doc.v1.DocumentService/RecordRecentDocument',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.RecordRecentDocumentRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.RecordRecentDocumentResponse,
    requestSerialize: serialize_yoresee_doc_v1_RecordRecentDocumentRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_RecordRecentDocumentRequest,
    responseSerialize: serialize_yoresee_doc_v1_RecordRecentDocumentResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_RecordRecentDocumentResponse,
  },
  // getDocumentYjsSnapshot fetches yjs snapshot by document external id.
getDocumentYjsSnapshot: {
    path: '/yoresee_doc.v1.DocumentService/GetDocumentYjsSnapshot',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.GetDocumentYjsSnapshotRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.GetDocumentYjsSnapshotResponse,
    requestSerialize: serialize_yoresee_doc_v1_GetDocumentYjsSnapshotRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_GetDocumentYjsSnapshotRequest,
    responseSerialize: serialize_yoresee_doc_v1_GetDocumentYjsSnapshotResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_GetDocumentYjsSnapshotResponse,
  },
  // saveDocumentYjsSnapshot saves yjs snapshot state.
saveDocumentYjsSnapshot: {
    path: '/yoresee_doc.v1.DocumentService/SaveDocumentYjsSnapshot',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.SaveDocumentYjsSnapshotRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.SaveDocumentYjsSnapshotResponse,
    requestSerialize: serialize_yoresee_doc_v1_SaveDocumentYjsSnapshotRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_SaveDocumentYjsSnapshotRequest,
    responseSerialize: serialize_yoresee_doc_v1_SaveDocumentYjsSnapshotResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_SaveDocumentYjsSnapshotResponse,
  },
  // getOwnDocuments lists documents owned by the caller.
getOwnDocuments: {
    path: '/yoresee_doc.v1.DocumentService/GetOwnDocuments',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.GetOwnDocumentsRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.GetOwnDocumentsResponse,
    requestSerialize: serialize_yoresee_doc_v1_GetOwnDocumentsRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_GetOwnDocumentsRequest,
    responseSerialize: serialize_yoresee_doc_v1_GetOwnDocumentsResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_GetOwnDocumentsResponse,
  },
  // createDocument creates a new document.
createDocument: {
    path: '/yoresee_doc.v1.DocumentService/CreateDocument',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.CreateDocumentRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.CreateDocumentResponse,
    requestSerialize: serialize_yoresee_doc_v1_CreateDocumentRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_CreateDocumentRequest,
    responseSerialize: serialize_yoresee_doc_v1_CreateDocumentResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_CreateDocumentResponse,
  },
  // updateDocument updates an existing document.
updateDocument: {
    path: '/yoresee_doc.v1.DocumentService/UpdateDocument',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentResponse,
    requestSerialize: serialize_yoresee_doc_v1_UpdateDocumentRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_UpdateDocumentRequest,
    responseSerialize: serialize_yoresee_doc_v1_UpdateDocumentResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_UpdateDocumentResponse,
  },
  // updateDocumentMeta updates document metadata without changing content.
updateDocumentMeta: {
    path: '/yoresee_doc.v1.DocumentService/UpdateDocumentMeta',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentMetaRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentMetaResponse,
    requestSerialize: serialize_yoresee_doc_v1_UpdateDocumentMetaRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_UpdateDocumentMetaRequest,
    responseSerialize: serialize_yoresee_doc_v1_UpdateDocumentMetaResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_UpdateDocumentMetaResponse,
  },
  // updateDocumentSettings updates settings fields for document.
updateDocumentSettings: {
    path: '/yoresee_doc.v1.DocumentService/UpdateDocumentSettings',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentSettingsRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentSettingsResponse,
    requestSerialize: serialize_yoresee_doc_v1_UpdateDocumentSettingsRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_UpdateDocumentSettingsRequest,
    responseSerialize: serialize_yoresee_doc_v1_UpdateDocumentSettingsResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_UpdateDocumentSettingsResponse,
  },
  // upload attachment and bind to document.
uploadDocumentAttachment: {
    path: '/yoresee_doc.v1.DocumentService/UploadDocumentAttachment',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.UploadDocumentAttachmentRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.UploadDocumentAttachmentResponse,
    requestSerialize: serialize_yoresee_doc_v1_UploadDocumentAttachmentRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_UploadDocumentAttachmentRequest,
    responseSerialize: serialize_yoresee_doc_v1_UploadDocumentAttachmentResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_UploadDocumentAttachmentResponse,
  },
  // list attachments by document.
listDocumentAttachments: {
    path: '/yoresee_doc.v1.DocumentService/ListDocumentAttachments',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.ListDocumentAttachmentsRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.ListDocumentAttachmentsResponse,
    requestSerialize: serialize_yoresee_doc_v1_ListDocumentAttachmentsRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_ListDocumentAttachmentsRequest,
    responseSerialize: serialize_yoresee_doc_v1_ListDocumentAttachmentsResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_ListDocumentAttachmentsResponse,
  },
  // delete an attachment from document.
deleteDocumentAttachment: {
    path: '/yoresee_doc.v1.DocumentService/DeleteDocumentAttachment',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.DeleteDocumentAttachmentRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.DeleteDocumentAttachmentResponse,
    requestSerialize: serialize_yoresee_doc_v1_DeleteDocumentAttachmentRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_DeleteDocumentAttachmentRequest,
    responseSerialize: serialize_yoresee_doc_v1_DeleteDocumentAttachmentResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_DeleteDocumentAttachmentResponse,
  },
  // list document history versions.
listDocumentVersions: {
    path: '/yoresee_doc.v1.DocumentService/ListDocumentVersions',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.ListDocumentVersionsRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.ListDocumentVersionsResponse,
    requestSerialize: serialize_yoresee_doc_v1_ListDocumentVersionsRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_ListDocumentVersionsRequest,
    responseSerialize: serialize_yoresee_doc_v1_ListDocumentVersionsResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_ListDocumentVersionsResponse,
  },
  // get document history version content.
getDocumentVersionContent: {
    path: '/yoresee_doc.v1.DocumentService/GetDocumentVersionContent',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.GetDocumentVersionContentRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.GetDocumentVersionContentResponse,
    requestSerialize: serialize_yoresee_doc_v1_GetDocumentVersionContentRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_GetDocumentVersionContentRequest,
    responseSerialize: serialize_yoresee_doc_v1_GetDocumentVersionContentResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_GetDocumentVersionContentResponse,
  },
  // save document as template
createTemplate: {
    path: '/yoresee_doc.v1.DocumentService/CreateTemplate',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.CreateTemplateRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.CreateTemplateResponse,
    requestSerialize: serialize_yoresee_doc_v1_CreateTemplateRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_CreateTemplateRequest,
    responseSerialize: serialize_yoresee_doc_v1_CreateTemplateResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_CreateTemplateResponse,
  },
  // list templates with filters and pagination.
listTemplates: {
    path: '/yoresee_doc.v1.DocumentService/ListTemplates',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.ListTemplatesRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.ListTemplatesResponse,
    requestSerialize: serialize_yoresee_doc_v1_ListTemplatesRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_ListTemplatesRequest,
    responseSerialize: serialize_yoresee_doc_v1_ListTemplatesResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_ListTemplatesResponse,
  },
  // list recent templates for caller.
listRecentTemplates: {
    path: '/yoresee_doc.v1.DocumentService/ListRecentTemplates',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.ListRecentTemplatesRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.ListRecentTemplatesResponse,
    requestSerialize: serialize_yoresee_doc_v1_ListRecentTemplatesRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_ListRecentTemplatesRequest,
    responseSerialize: serialize_yoresee_doc_v1_ListRecentTemplatesResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_ListRecentTemplatesResponse,
  },
  // get template by id.
getTemplate: {
    path: '/yoresee_doc.v1.DocumentService/GetTemplate',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.GetTemplateRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.GetTemplateResponse,
    requestSerialize: serialize_yoresee_doc_v1_GetTemplateRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_GetTemplateRequest,
    responseSerialize: serialize_yoresee_doc_v1_GetTemplateResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_GetTemplateResponse,
  },
  // update template settings.
updateTemplateSettings: {
    path: '/yoresee_doc.v1.DocumentService/UpdateTemplateSettings',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.UpdateTemplateSettingsRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.UpdateTemplateSettingsResponse,
    requestSerialize: serialize_yoresee_doc_v1_UpdateTemplateSettingsRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_UpdateTemplateSettingsRequest,
    responseSerialize: serialize_yoresee_doc_v1_UpdateTemplateSettingsResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_UpdateTemplateSettingsResponse,
  },
  // delete a document.
deleteDocument: {
    path: '/yoresee_doc.v1.DocumentService/DeleteDocument',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.DeleteDocumentRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.DeleteDocumentResponse,
    requestSerialize: serialize_yoresee_doc_v1_DeleteDocumentRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_DeleteDocumentRequest,
    responseSerialize: serialize_yoresee_doc_v1_DeleteDocumentResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_DeleteDocumentResponse,
  },
};

exports.DocumentServiceClient = grpc.makeGenericClientConstructor(DocumentServiceService, 'DocumentService');
// commentService provides document comment APIs.
var CommentServiceService = exports.CommentServiceService = {
  // create a comment for document.
createDocumentComment: {
    path: '/yoresee_doc.v1.CommentService/CreateDocumentComment',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.CreateDocumentCommentRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.CreateDocumentCommentResponse,
    requestSerialize: serialize_yoresee_doc_v1_CreateDocumentCommentRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_CreateDocumentCommentRequest,
    responseSerialize: serialize_yoresee_doc_v1_CreateDocumentCommentResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_CreateDocumentCommentResponse,
  },
  // list comments for document.
listDocumentComments: {
    path: '/yoresee_doc.v1.CommentService/ListDocumentComments',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.ListDocumentCommentsRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.ListDocumentCommentsResponse,
    requestSerialize: serialize_yoresee_doc_v1_ListDocumentCommentsRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_ListDocumentCommentsRequest,
    responseSerialize: serialize_yoresee_doc_v1_ListDocumentCommentsResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_ListDocumentCommentsResponse,
  },
  // delete a comment.
deleteDocumentComment: {
    path: '/yoresee_doc.v1.CommentService/DeleteDocumentComment',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.DeleteDocumentCommentRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.DeleteDocumentCommentResponse,
    requestSerialize: serialize_yoresee_doc_v1_DeleteDocumentCommentRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_DeleteDocumentCommentRequest,
    responseSerialize: serialize_yoresee_doc_v1_DeleteDocumentCommentResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_DeleteDocumentCommentResponse,
  },
  // update a comment.
updateDocumentComment: {
    path: '/yoresee_doc.v1.CommentService/UpdateDocumentComment',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentCommentRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.UpdateDocumentCommentResponse,
    requestSerialize: serialize_yoresee_doc_v1_UpdateDocumentCommentRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_UpdateDocumentCommentRequest,
    responseSerialize: serialize_yoresee_doc_v1_UpdateDocumentCommentResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_UpdateDocumentCommentResponse,
  },
};

exports.CommentServiceClient = grpc.makeGenericClientConstructor(CommentServiceService, 'CommentService');
// knowledgeBaseService provides knowledge base management and discovery APIs.
var KnowledgeBaseServiceService = exports.KnowledgeBaseServiceService = {
  // list knowledge bases with filters and pagination.
listKnowledgeBases: {
    path: '/yoresee_doc.v1.KnowledgeBaseService/ListKnowledgeBases',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.ListKnowledgeBasesRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.ListKnowledgeBasesResponse,
    requestSerialize: serialize_yoresee_doc_v1_ListKnowledgeBasesRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_ListKnowledgeBasesRequest,
    responseSerialize: serialize_yoresee_doc_v1_ListKnowledgeBasesResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_ListKnowledgeBasesResponse,
  },
  // get a knowledge base by external ID, optionally recording a recent-access log.
getKnowledgeBase: {
    path: '/yoresee_doc.v1.KnowledgeBaseService/GetKnowledgeBase',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.GetKnowledgeBaseRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.GetKnowledgeBaseResponse,
    requestSerialize: serialize_yoresee_doc_v1_GetKnowledgeBaseRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_GetKnowledgeBaseRequest,
    responseSerialize: serialize_yoresee_doc_v1_GetKnowledgeBaseResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_GetKnowledgeBaseResponse,
  },
  // create a knowledge base for the caller.
createKnowledgeBase: {
    path: '/yoresee_doc.v1.KnowledgeBaseService/CreateKnowledgeBase',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.CreateKnowledgeBaseRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.CreateKnowledgeBaseResponse,
    requestSerialize: serialize_yoresee_doc_v1_CreateKnowledgeBaseRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_CreateKnowledgeBaseRequest,
    responseSerialize: serialize_yoresee_doc_v1_CreateKnowledgeBaseResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_CreateKnowledgeBaseResponse,
  },
  // list the caller's recent knowledge bases. User identity is derived from auth context.
listRecentKnowledgeBases: {
    path: '/yoresee_doc.v1.KnowledgeBaseService/ListRecentKnowledgeBases',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.ListRecentKnowledgeBasesRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.ListRecentKnowledgeBasesResponse,
    requestSerialize: serialize_yoresee_doc_v1_ListRecentKnowledgeBasesRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_ListRecentKnowledgeBasesRequest,
    responseSerialize: serialize_yoresee_doc_v1_ListRecentKnowledgeBasesResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_ListRecentKnowledgeBasesResponse,
  },
};

exports.KnowledgeBaseServiceClient = grpc.makeGenericClientConstructor(KnowledgeBaseServiceService, 'KnowledgeBaseService');
// systemService provides system health and info APIs.
var SystemServiceService = exports.SystemServiceService = {
  // health returns service health status.
health: {
    path: '/yoresee_doc.v1.SystemService/Health',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.HealthRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.HealthResponse,
    requestSerialize: serialize_yoresee_doc_v1_HealthRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_HealthRequest,
    responseSerialize: serialize_yoresee_doc_v1_HealthResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_HealthResponse,
  },
  // systemInfo returns system info and config.
systemInfo: {
    path: '/yoresee_doc.v1.SystemService/SystemInfo',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.SystemInfoRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.SystemInfoResponse,
    requestSerialize: serialize_yoresee_doc_v1_SystemInfoRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_SystemInfoRequest,
    responseSerialize: serialize_yoresee_doc_v1_SystemInfoResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_SystemInfoResponse,
  },
};

exports.SystemServiceClient = grpc.makeGenericClientConstructor(SystemServiceService, 'SystemService');
// settingService provides settings schema and update APIs.
var SettingServiceService = exports.SettingServiceService = {
  // get settings schema with current values.
getSettings: {
    path: '/yoresee_doc.v1.SettingService/GetSettings',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.GetSettingsRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.GetSettingsResponse,
    requestSerialize: serialize_yoresee_doc_v1_GetSettingsRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_GetSettingsRequest,
    responseSerialize: serialize_yoresee_doc_v1_GetSettingsResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_GetSettingsResponse,
  },
  // update settings values.
updateSettings: {
    path: '/yoresee_doc.v1.SettingService/UpdateSettings',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.UpdateSettingsRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.UpdateSettingsResponse,
    requestSerialize: serialize_yoresee_doc_v1_UpdateSettingsRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_UpdateSettingsRequest,
    responseSerialize: serialize_yoresee_doc_v1_UpdateSettingsResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_UpdateSettingsResponse,
  },
};

exports.SettingServiceClient = grpc.makeGenericClientConstructor(SettingServiceService, 'SettingService');
// membershipService provides user group and org structure management APIs.
var MembershipServiceService = exports.MembershipServiceService = {
  // list user groups with pagination.
listUserGroups: {
    path: '/yoresee_doc.v1.MembershipService/ListUserGroups',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.ListUserGroupsRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.ListUserGroupsResponse,
    requestSerialize: serialize_yoresee_doc_v1_ListUserGroupsRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_ListUserGroupsRequest,
    responseSerialize: serialize_yoresee_doc_v1_ListUserGroupsResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_ListUserGroupsResponse,
  },
  // get a user group by external id.
getUserGroup: {
    path: '/yoresee_doc.v1.MembershipService/GetUserGroup',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.GetUserGroupRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.GetUserGroupResponse,
    requestSerialize: serialize_yoresee_doc_v1_GetUserGroupRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_GetUserGroupRequest,
    responseSerialize: serialize_yoresee_doc_v1_GetUserGroupResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_GetUserGroupResponse,
  },
  // create user group and optional members.
createUserGroup: {
    path: '/yoresee_doc.v1.MembershipService/CreateUserGroup',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.CreateUserGroupRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.CreateUserGroupResponse,
    requestSerialize: serialize_yoresee_doc_v1_CreateUserGroupRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_CreateUserGroupRequest,
    responseSerialize: serialize_yoresee_doc_v1_CreateUserGroupResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_CreateUserGroupResponse,
  },
  // update user group metadata and optional member set.
updateUserGroup: {
    path: '/yoresee_doc.v1.MembershipService/UpdateUserGroup',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.UpdateUserGroupRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.UpdateUserGroupResponse,
    requestSerialize: serialize_yoresee_doc_v1_UpdateUserGroupRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_UpdateUserGroupRequest,
    responseSerialize: serialize_yoresee_doc_v1_UpdateUserGroupResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_UpdateUserGroupResponse,
  },
  // delete a user group and its memberships.
deleteUserGroup: {
    path: '/yoresee_doc.v1.MembershipService/DeleteUserGroup',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.DeleteUserGroupRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.DeleteUserGroupResponse,
    requestSerialize: serialize_yoresee_doc_v1_DeleteUserGroupRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_DeleteUserGroupRequest,
    responseSerialize: serialize_yoresee_doc_v1_DeleteUserGroupResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_DeleteUserGroupResponse,
  },
  // list users for member management.
listUsers: {
    path: '/yoresee_doc.v1.MembershipService/ListUsers',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.ListUsersRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.ListUsersResponse,
    requestSerialize: serialize_yoresee_doc_v1_ListUsersRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_ListUsersRequest,
    responseSerialize: serialize_yoresee_doc_v1_ListUsersResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_ListUsersResponse,
  },
  // update user info or status.
updateUser: {
    path: '/yoresee_doc.v1.MembershipService/UpdateUser',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.UpdateUserRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.UpdateUserResponse,
    requestSerialize: serialize_yoresee_doc_v1_UpdateUserRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_UpdateUserRequest,
    responseSerialize: serialize_yoresee_doc_v1_UpdateUserResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_UpdateUserResponse,
  },
  // list user group members with pagination.
listUserGroupMembers: {
    path: '/yoresee_doc.v1.MembershipService/ListUserGroupMembers',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.ListUserGroupMembersRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.ListUserGroupMembersResponse,
    requestSerialize: serialize_yoresee_doc_v1_ListUserGroupMembersRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_ListUserGroupMembersRequest,
    responseSerialize: serialize_yoresee_doc_v1_ListUserGroupMembersResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_ListUserGroupMembersResponse,
  },
  // list org nodes with pagination.
listOrgNodes: {
    path: '/yoresee_doc.v1.MembershipService/ListOrgNodes',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.ListOrgNodesRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.ListOrgNodesResponse,
    requestSerialize: serialize_yoresee_doc_v1_ListOrgNodesRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_ListOrgNodesRequest,
    responseSerialize: serialize_yoresee_doc_v1_ListOrgNodesResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_ListOrgNodesResponse,
  },
  // get an org node by external id.
getOrgNode: {
    path: '/yoresee_doc.v1.MembershipService/GetOrgNode',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.GetOrgNodeRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.GetOrgNodeResponse,
    requestSerialize: serialize_yoresee_doc_v1_GetOrgNodeRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_GetOrgNodeRequest,
    responseSerialize: serialize_yoresee_doc_v1_GetOrgNodeResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_GetOrgNodeResponse,
  },
  // create org node and optional members.
createOrgNode: {
    path: '/yoresee_doc.v1.MembershipService/CreateOrgNode',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.CreateOrgNodeRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.CreateOrgNodeResponse,
    requestSerialize: serialize_yoresee_doc_v1_CreateOrgNodeRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_CreateOrgNodeRequest,
    responseSerialize: serialize_yoresee_doc_v1_CreateOrgNodeResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_CreateOrgNodeResponse,
  },
  // update org node metadata and optional member set.
updateOrgNode: {
    path: '/yoresee_doc.v1.MembershipService/UpdateOrgNode',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.UpdateOrgNodeRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.UpdateOrgNodeResponse,
    requestSerialize: serialize_yoresee_doc_v1_UpdateOrgNodeRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_UpdateOrgNodeRequest,
    responseSerialize: serialize_yoresee_doc_v1_UpdateOrgNodeResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_UpdateOrgNodeResponse,
  },
  // delete an org node and its memberships.
deleteOrgNode: {
    path: '/yoresee_doc.v1.MembershipService/DeleteOrgNode',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.DeleteOrgNodeRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.DeleteOrgNodeResponse,
    requestSerialize: serialize_yoresee_doc_v1_DeleteOrgNodeRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_DeleteOrgNodeRequest,
    responseSerialize: serialize_yoresee_doc_v1_DeleteOrgNodeResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_DeleteOrgNodeResponse,
  },
  // move an org node to a new parent.
moveOrgNode: {
    path: '/yoresee_doc.v1.MembershipService/MoveOrgNode',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.MoveOrgNodeRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.MoveOrgNodeResponse,
    requestSerialize: serialize_yoresee_doc_v1_MoveOrgNodeRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_MoveOrgNodeRequest,
    responseSerialize: serialize_yoresee_doc_v1_MoveOrgNodeResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_MoveOrgNodeResponse,
  },
  // list org node members with pagination.
listOrgNodeMembers: {
    path: '/yoresee_doc.v1.MembershipService/ListOrgNodeMembers',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.ListOrgNodeMembersRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.ListOrgNodeMembersResponse,
    requestSerialize: serialize_yoresee_doc_v1_ListOrgNodeMembersRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_ListOrgNodeMembersRequest,
    responseSerialize: serialize_yoresee_doc_v1_ListOrgNodeMembersResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_ListOrgNodeMembersResponse,
  },
};

exports.MembershipServiceClient = grpc.makeGenericClientConstructor(MembershipServiceService, 'MembershipService');
// invitationService provides invitation management APIs.
var InvitationServiceService = exports.InvitationServiceService = {
  // create invitation code.
createInvitation: {
    path: '/yoresee_doc.v1.InvitationService/CreateInvitation',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.CreateInvitationRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.CreateInvitationResponse,
    requestSerialize: serialize_yoresee_doc_v1_CreateInvitationRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_CreateInvitationRequest,
    responseSerialize: serialize_yoresee_doc_v1_CreateInvitationResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_CreateInvitationResponse,
  },
  // list invitations with filters and pagination.
listInvitations: {
    path: '/yoresee_doc.v1.InvitationService/ListInvitations',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.ListInvitationsRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.ListInvitationsResponse,
    requestSerialize: serialize_yoresee_doc_v1_ListInvitationsRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_ListInvitationsRequest,
    responseSerialize: serialize_yoresee_doc_v1_ListInvitationsResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_ListInvitationsResponse,
  },
  // update invitation code.
updateInvitation: {
    path: '/yoresee_doc.v1.InvitationService/UpdateInvitation',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.UpdateInvitationRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.UpdateInvitationResponse,
    requestSerialize: serialize_yoresee_doc_v1_UpdateInvitationRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_UpdateInvitationRequest,
    responseSerialize: serialize_yoresee_doc_v1_UpdateInvitationResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_UpdateInvitationResponse,
  },
  // delete invitation code.
deleteInvitation: {
    path: '/yoresee_doc.v1.InvitationService/DeleteInvitation',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.DeleteInvitationRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.DeleteInvitationResponse,
    requestSerialize: serialize_yoresee_doc_v1_DeleteInvitationRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_DeleteInvitationRequest,
    responseSerialize: serialize_yoresee_doc_v1_DeleteInvitationResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_DeleteInvitationResponse,
  },
  // list invitation usage records.
listInvitationRecords: {
    path: '/yoresee_doc.v1.InvitationService/ListInvitationRecords',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.ListInvitationRecordsRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.ListInvitationRecordsResponse,
    requestSerialize: serialize_yoresee_doc_v1_ListInvitationRecordsRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_ListInvitationRecordsRequest,
    responseSerialize: serialize_yoresee_doc_v1_ListInvitationRecordsResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_ListInvitationRecordsResponse,
  },
};

exports.InvitationServiceClient = grpc.makeGenericClientConstructor(InvitationServiceService, 'InvitationService');
// notificationService provides notification APIs.
var NotificationServiceService = exports.NotificationServiceService = {
  // create notifications (single or batch).
createNotification: {
    path: '/yoresee_doc.v1.NotificationService/CreateNotification',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.CreateNotificationRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.CreateNotificationResponse,
    requestSerialize: serialize_yoresee_doc_v1_CreateNotificationRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_CreateNotificationRequest,
    responseSerialize: serialize_yoresee_doc_v1_CreateNotificationResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_CreateNotificationResponse,
  },
  // list notifications for current user.
listNotifications: {
    path: '/yoresee_doc.v1.NotificationService/ListNotifications',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.ListNotificationsRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.ListNotificationsResponse,
    requestSerialize: serialize_yoresee_doc_v1_ListNotificationsRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_ListNotificationsRequest,
    responseSerialize: serialize_yoresee_doc_v1_ListNotificationsResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_ListNotificationsResponse,
  },
  // mark notifications as read.
markNotificationsRead: {
    path: '/yoresee_doc.v1.NotificationService/MarkNotificationsRead',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.MarkNotificationsReadRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.MarkNotificationsReadResponse,
    requestSerialize: serialize_yoresee_doc_v1_MarkNotificationsReadRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_MarkNotificationsReadRequest,
    responseSerialize: serialize_yoresee_doc_v1_MarkNotificationsReadResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_MarkNotificationsReadResponse,
  },
  // mark all notifications as read.
markAllNotificationsRead: {
    path: '/yoresee_doc.v1.NotificationService/MarkAllNotificationsRead',
    requestStream: false,
    responseStream: false,
    requestType: yoresee_doc_v1_yoresee_doc_pb.MarkAllNotificationsReadRequest,
    responseType: yoresee_doc_v1_yoresee_doc_pb.MarkAllNotificationsReadResponse,
    requestSerialize: serialize_yoresee_doc_v1_MarkAllNotificationsReadRequest,
    requestDeserialize: deserialize_yoresee_doc_v1_MarkAllNotificationsReadRequest,
    responseSerialize: serialize_yoresee_doc_v1_MarkAllNotificationsReadResponse,
    responseDeserialize: deserialize_yoresee_doc_v1_MarkAllNotificationsReadResponse,
  },
};

exports.NotificationServiceClient = grpc.makeGenericClientConstructor(NotificationServiceService, 'NotificationService');
