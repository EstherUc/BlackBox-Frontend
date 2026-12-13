import type { Case, CaseStatus } from "../models/case.model";
import type { Session } from "../models/session.model";


//Calcular el estado de cada caso según las partidas del usuario.
export function getCaseStatus( caseData: Case, cases: Case[], sessions: Session[]): CaseStatus {

    //Tiene alguna partida completada?
    const completed = sessions.some(session =>
        session.caseId === caseData._id && session.status === "completed"
    );

    if (completed) return "completed";

    //Tiene una partida activa?
    const active = sessions.some(session =>
        session.caseId === caseData._id && session.status === "active"
    );

    if (active) return "active";

    //Primer caso siempre desbloqueado.
    if (caseData.order === 1) return "available";

    //Ha completado la investigación anterior?
    const previousCase = cases.find(item =>
        item.order === caseData.order - 1
    );

    const previousCompleted = sessions.some(session =>
        session.caseId === previousCase?._id && session.status === "completed"
    );

    //Si ha completado el caso anterior estará disponible, sino bloqueado
    return previousCompleted ? "available" : "locked";
}