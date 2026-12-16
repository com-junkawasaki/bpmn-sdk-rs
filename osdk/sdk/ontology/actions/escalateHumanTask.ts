import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateHumanTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assigneeExpression: {
      displayName: 'AssigneeExpression';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    escalationEnabled: {
      displayName: 'EscalationEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    slaDurationMinutes: {
      displayName: 'SlaDurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    taskName: {
      displayName: 'TaskName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers an escalation for a human task that has exceeded its SLA duration, reassigning to a higher-authority role.
   */
  export interface Params {
    readonly assigneeExpression: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalationEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly slaDurationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly taskName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers an escalation for a human task that has exceeded its SLA duration, reassigning to a higher-authority role.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateHumanTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateHumanTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers an escalation for a human task that has exceeded its SLA duration, reassigning to a higher-authority role.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assigneeExpression
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [escalationEnabled]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} slaDurationMinutes
 * @param {ActionParam.PrimitiveType<"string">} taskName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateHumanTask extends ActionDefinition<escalateHumanTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateHumanTask';
    description: 'Triggers an escalation for a human task that has exceeded its SLA duration, reassigning to a higher-authority role.';
    displayName: 'Escalate Human Task';
    modifiedEntities: {
      HumanTaskDefinition: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateHumanTask.ParamsDefinition;
    rid: 'ri.action.escalate-human-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-human-task';

    signatures: escalateHumanTask.Signatures;
  };
  apiName: 'escalateHumanTask';
  type: 'action';
  unsanitizedApiName: 'escalate-human-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateHumanTask: escalateHumanTask = {
  apiName: 'escalateHumanTask',
  type: 'action',
  unsanitizedApiName: 'escalate-human-task',
  osdkMetadata: $osdkMetadata,
};
